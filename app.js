// app.js — AmeriNat CDFI Intelligence CRM

// ── State ──────────────────────────────────────────────────
// If a master dataset was imported via Excel, prefer it over the bundled data.js
const importedMaster = JSON.parse(localStorage.getItem('amerinet_master_cdfis') || 'null');
let CDFIS = importedMaster && importedMaster.length ? [...importedMaster] : [...CDFI_DATA];
let customCDFIs = JSON.parse(localStorage.getItem('amerinet_custom_cdfis') || '[]');

// New status state — keyed by id: { status: 'contacted'|'responded'|'closed', contactedDate, respondedDate, closedDate, note }
let cdfiStatus = JSON.parse(localStorage.getItem('amerinet_cdfi_status') || '{}');

// Sender identity + email preferences, saved once and reused across every drafted email
let senderSettings = JSON.parse(localStorage.getItem('amerinet_sender_settings') || '{}');

// Migrate legacy contacted-only state, if present
const legacyContacted = JSON.parse(localStorage.getItem('amerinet_contacted') || '{}');
if (Object.keys(legacyContacted).length && !Object.keys(cdfiStatus).length) {
  for (const id in legacyContacted) {
    cdfiStatus[id] = {
      status: 'contacted',
      contactedDate: legacyContacted[id].date,
      note: legacyContacted[id].note || ''
    };
  }
  localStorage.setItem('amerinet_cdfi_status', JSON.stringify(cdfiStatus));
}

let selectedId = null;
let statusFilter = 'not_contacted'; // 'all' | 'not_contacted' | 'contacted' | 'responded' | 'follow_up' | 'closed'
let currentEmailData = null;
let newContactsList = [];

// Merge custom CDFIs
if (customCDFIs.length) {
  CDFIS = [...CDFIS, ...customCDFIs];
}

// Promote roster entries into the dataset as lightweight records (IDs 10000+)
if (typeof CDFI_ROSTER !== 'undefined' && Array.isArray(CDFI_ROSTER)) {
  const existingNames = new Set(CDFIS.map(c => c.name.toLowerCase().trim()));
  let nextId = 10000;
  CDFI_ROSTER.forEach(([name, city, state, typeCode, focus]) => {
    if (existingNames.has(name.toLowerCase().trim())) return;
    CDFIS.push({
      id: nextId++,
      name,
      city,
      state,
      aum: 0,
      focus: focus || [],
      mission: '',
      lending: true,
      servicing: false,
      inHouse: false,
      website: '',
      type: ROSTER_TYPE_MAP[typeCode] || typeCode,
      contacts: [],
      isRoster: true
    });
  });
}

// ── Utilities ──────────────────────────────────────────────
function formatAUM(n) {
  if (!n) return '—';
  if (n >= 1e9) return '$' + (n / 1e9).toFixed(1) + 'B';
  if (n >= 1e6) return '$' + Math.round(n / 1e6) + 'M';
  if (n >= 1e3) return '$' + Math.round(n / 1e3) + 'K';
  return '$' + n;
}

function getSize(aum) {
  if (aum >= 100000000) return 'large';
  if (aum >= 10000000) return 'medium';
  return 'small';
}

function getSizeLabel(aum) {
  if (!aum) return '—';
  if (aum >= 100000000) return 'Large';
  if (aum >= 10000000) return 'Medium';
  return 'Small';
}

function getTagClass(f) {
  const map = {
    'Small Business': 'tag-small-biz',
    'Women': 'tag-women',
    'BIPOC': 'tag-bipoc',
    'Housing': 'tag-housing',
    'Rural': 'tag-rural',
    'Education': 'tag-education',
    'Agriculture': 'tag-ag',
    'Veterans': 'tag-veteran',
    'Health': 'tag-health',
    'Environment': 'tag-env'
  };
  return 'focus-tag ' + (map[f] || 'tag-default');
}

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

const AVATAR_COLORS = [
  { bg: '#d6eaf8', text: '#1a5276' },
  { bg: '#d5f5e3', text: '#196f3d' },
  { bg: '#fde8d8', text: '#935116' },
  { bg: '#e8daef', text: '#76448a' },
  { bg: '#fdebd0', text: '#7e5109' },
  { bg: '#d0ece7', text: '#0e6655' },
];
function getAvatarColor(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) & 0xffffffff;
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length];
}

function fmtDate(d) {
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function daysSince(dateStr) {
  if (!dateStr) return 0;
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return 0;
  return Math.floor((Date.now() - d.getTime()) / (1000 * 60 * 60 * 24));
}

function effectiveStatus(id) {
  const s = cdfiStatus[id];
  if (!s) return 'none';
  if (s.status === 'contacted' && !s.respondedDate && daysSince(s.contactedDate) > 14) return 'follow_up';
  return s.status;
}

function statusLabel(s) {
  return ({
    none: 'Not contacted',
    contacted: 'Contacted',
    responded: 'Responded',
    follow_up: 'Follow-up needed',
    closed: 'Closed'
  })[s] || s;
}

// ── Filters ────────────────────────────────────────────────
function initStateFilter() {
  const states = [...new Set(CDFIS.map(c => c.state))].sort();
  const sel = document.getElementById('state-filter');
  states.forEach(s => {
    const o = document.createElement('option');
    o.value = s; o.textContent = s;
    sel.appendChild(o);
  });
}

function getFiltered() {
  const search = document.getElementById('search-input').value.toLowerCase().trim();
  const state = document.getElementById('state-filter').value;
  const size = document.getElementById('size-filter').value;
  const focus = document.getElementById('focus-filter').value;
  return CDFIS.filter(c => {
    const es = effectiveStatus(c.id);
    if (statusFilter === 'not_contacted' && es !== 'none') return false;
    if (statusFilter === 'contacted' && es !== 'contacted') return false;
    if (statusFilter === 'responded' && es !== 'responded') return false;
    if (statusFilter === 'follow_up' && es !== 'follow_up') return false;
    if (statusFilter === 'closed' && es !== 'closed') return false;
    if (state && c.state !== state) return false;
    if (size && c.aum && getSize(c.aum) !== size) return false;
    if (focus && !c.focus.includes(focus)) return false;
    if (search) {
      const haystack = [c.name, c.city, c.state, c.mission, ...c.focus].join(' ').toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    return true;
  });
}

function setStatusFilter(name) {
  statusFilter = name;
  document.querySelectorAll('.filter-btn[data-filter]').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === name);
  });
  renderList();
}

// ── Render List ────────────────────────────────────────────
function renderList() {
  const filtered = getFiltered();
  const panel = document.getElementById('list-panel');
  document.getElementById('results-count').textContent = `${filtered.length} of ${CDFIS.length}`;

  if (!filtered.length) {
    panel.innerHTML = '<div class="empty-state">No CDFIs match your current filters.<br>Try adjusting your search or filters.</div>';
    renderHeaderStats();
    return;
  }

  panel.innerHTML = filtered.map(c => {
    const es = effectiveStatus(c.id);
    const s = cdfiStatus[c.id];
    let badgeMarkup;
    if (es === 'contacted') badgeMarkup = `<span class="badge badge-contacted">✓ Contacted ${s.contactedDate || ''}</span>`;
    else if (es === 'responded') badgeMarkup = `<span class="badge badge-responded">↩ Responded ${s.respondedDate || ''}</span>`;
    else if (es === 'follow_up') badgeMarkup = `<span class="badge badge-followup">⚠ Follow-up needed</span>`;
    else if (es === 'closed') badgeMarkup = `<span class="badge badge-closed">— Closed</span>`;
    else badgeMarkup = `<span class="badge badge-not-contacted">Not contacted</span>`;

    const aumStr = c.aum ? formatAUM(c.aum) : (c.type || '');
    const sizeStr = c.aum ? getSizeLabel(c.aum) : (c.isRoster ? 'Roster' : '');

    return `<div class="cdfi-card${selectedId === c.id ? ' selected' : ''}" onclick="selectCDFI(${c.id})">
      <div class="cdfi-card-header">
        <div style="min-width:0">
          <div class="cdfi-name">${c.name}</div>
          <div class="cdfi-location">${c.city}, ${c.state}${c.type && !c.aum ? ' · ' + c.type : ''}</div>
        </div>
        <div class="card-right">
          <div class="card-aum">${aumStr}</div>
          <div class="card-size">${sizeStr}</div>
        </div>
      </div>
      <div class="card-badges">
        ${c.focus.slice(0, 3).map(f => `<span class="badge badge-focus">${f}</span>`).join('')}
        ${badgeMarkup}
      </div>
    </div>`;
  }).join('');

  renderHeaderStats();
}

function renderHeaderStats() {
  let contacted = 0, responded = 0, follow = 0, closed = 0;
  CDFIS.forEach(c => {
    const es = effectiveStatus(c.id);
    if (es === 'contacted') contacted++;
    else if (es === 'responded') responded++;
    else if (es === 'follow_up') follow++;
    else if (es === 'closed') closed++;
  });
  document.getElementById('header-stats').innerHTML = `
    <div class="hstat"><div class="hstat-num">${CDFIS.length}</div><div class="hstat-label">Total CDFIs</div></div>
    <div class="hstat"><div class="hstat-num">${contacted}</div><div class="hstat-label">Contacted</div></div>
    <div class="hstat"><div class="hstat-num">${responded}</div><div class="hstat-label">Responded</div></div>
    <div class="hstat hstat-warn"><div class="hstat-num">${follow}</div><div class="hstat-label">Follow-up</div></div>
  `;
}

// ── Render Detail ──────────────────────────────────────────
function selectCDFI(id) {
  selectedId = id;
  renderList();
  renderDetail();
}

function renderDetail() {
  const c = CDFIS.find(x => x.id === selectedId);
  if (!c) return;
  const es = effectiveStatus(c.id);
  const s = cdfiStatus[c.id] || {};
  const panel = document.getElementById('detail-panel');

  let statusBanner = '';
  if (es === 'contacted') {
    statusBanner = `<span class="status-pill status-pill-contacted">✓ Contacted ${s.contactedDate}${s.note ? ' — ' + s.note : ''}</span>`;
  } else if (es === 'responded') {
    statusBanner = `<span class="status-pill status-pill-responded">↩ Responded ${s.respondedDate}${s.note ? ' — ' + s.note : ''}</span>`;
  } else if (es === 'follow_up') {
    statusBanner = `<span class="status-pill status-pill-followup">⚠ Follow-up needed (last contact ${s.contactedDate}, ${daysSince(s.contactedDate)} days ago)</span>`;
  } else if (es === 'closed') {
    statusBanner = `<span class="status-pill status-pill-closed">— Closed${s.closedDate ? ' on ' + s.closedDate : ''}${s.note ? ' — ' + s.note : ''}</span>`;
  }

  const websiteHtml = c.website
    ? `<a href="https://${c.website}" target="_blank" rel="noopener">${c.website}</a>`
    : `<span style="color:var(--text-subtle)">No website on file</span>`;

  const rosterNotice = c.isRoster
    ? `<div class="roster-notice">
         This is a roster entry from the CDFI Fund certified list. Profile details and leadership contacts haven't been filled in yet.
         <button class="btn-research" onclick="researchContacts(${c.id})">🔎 Research with AI</button>
       </div>` : '';

  panel.innerHTML = `
    <div class="detail-header">
      <div class="detail-header-row">
        <div style="min-width:0">
          <div class="detail-name">${c.name}</div>
          <div class="detail-meta">
            <span>${c.city}, ${c.state}</span>
            ${c.type ? '<span>·</span><span>' + c.type + '</span>' : ''}
            <span>·</span>
            ${websiteHtml}
          </div>
        </div>
        <div class="header-actions">
          <button class="contact-status-btn btn-edit" onclick="openEditModal(${c.id})">Edit</button>
          <div class="status-menu-wrap">
            <button class="contact-status-btn btn-status-menu" onclick="toggleStatusMenu(event)">Status ▾</button>
            <div class="status-menu" onclick="event.stopPropagation()">
              <button onclick="setStatus(${c.id}, 'contacted')">✓ Mark Contacted</button>
              <button onclick="setStatus(${c.id}, 'responded')">↩ Mark Responded</button>
              <button onclick="setStatus(${c.id}, 'closed')">— Mark Closed / Not interested</button>
              ${es !== 'none' ? `<button class="status-menu-clear" onclick="clearStatus(${c.id})">Clear status</button>` : ''}
            </div>
          </div>
        </div>
      </div>
      ${statusBanner ? `<div style="margin-top:8px">${statusBanner}</div>` : ''}
      ${es === 'none' ? `<div class="note-row">
            <input class="note-input" id="contact-note" placeholder="Add a note (optional)..." />
            <button class="btn-save-note" onclick="setStatus(${c.id}, 'contacted', true)">Save & Mark Contacted</button>
          </div>` : ''}
    </div>

    <div class="detail-body">
      ${rosterNotice}

      ${c.mission ? `<div class="section">
        <div class="section-title">Mission</div>
        <div class="mission-text">${c.mission}</div>
      </div>` : ''}

      <div class="section">
        <div class="section-title">Financial Overview</div>
        <div class="info-grid">
          <div class="info-card"><div class="info-label">Assets Under Management</div><div class="info-value large">${formatAUM(c.aum)}</div></div>
          <div class="info-card"><div class="info-label">Organization Size</div><div class="info-value large">${getSizeLabel(c.aum)}</div></div>
          ${c.type ? `<div class="info-card"><div class="info-label">CDFI Type</div><div class="info-value">${c.type}</div></div>` : ''}
        </div>
      </div>

      <div class="section">
        <div class="section-title">Focus Areas</div>
        <div class="focus-tags">${c.focus.length ? c.focus.map(f => `<span class="${getTagClass(f)}">${f}</span>`).join('') : '<span style="color:var(--text-subtle);font-size:13px">None on file</span>'}</div>
      </div>

      <div class="section">
        <div class="section-title">Loan Portfolio Operations</div>
        <div class="portfolio-grid">
          <div class="portfolio-item">
            <div class="portfolio-label">Originating Loans</div>
            <div class="portfolio-val ${c.lending ? 'check-yes' : 'check-no'}">${c.lending ? '✓ Yes' : '✗ No'}</div>
          </div>
          <div class="portfolio-item">
            <div class="portfolio-label">Loan Servicing</div>
            <div class="portfolio-val ${c.servicing ? 'check-yes' : 'check-no'}">${c.servicing ? '✓ Yes' : '✗ No'}</div>
          </div>
          <div class="portfolio-item">
            <div class="portfolio-label">In-House Operations</div>
            <div class="portfolio-val ${c.inHouse ? 'check-yes' : 'check-no'}">${c.inHouse ? '✓ Yes' : '✗ No'}</div>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="section-title">Leadership & Contacts</div>
        ${c.contacts.length ? c.contacts.map((p, i) => {
          const ac = getAvatarColor(p.name);
          const bg = p.color || ac.bg;
          const tc = p.textColor || ac.text;
          const av = p.avatar || initials(p.name);
          return `<div class="contact-card">
            <div class="avatar" style="background:${bg};color:${tc}">${av}</div>
            <div class="contact-info">
              <div class="contact-name">${p.name}</div>
              <div class="contact-title-text">${p.title}</div>
              ${p.email ? `<div class="contact-email-text">${p.email}</div>` : ''}
              ${p.phone ? `<div class="contact-email-text">📞 ${p.phone}</div>` : ''}
            </div>
            <button class="email-btn" onclick="openEmailModal(${c.id}, ${i})">✉ Draft Email</button>
          </div>`;
        }).join('') : `<div class="empty-contacts">
            No contacts on file yet.
            <button class="btn-research btn-research-inline" onclick="researchContacts(${c.id})">🔎 Research with AI</button>
          </div>`}
      </div>
    </div>
  `;
}

function toggleStatusMenu(e) {
  e.stopPropagation();
  const menu = e.currentTarget.parentElement.querySelector('.status-menu');
  document.querySelectorAll('.status-menu.open').forEach(m => { if (m !== menu) m.classList.remove('open'); });
  menu.classList.toggle('open');
}
document.addEventListener('click', () => {
  document.querySelectorAll('.status-menu.open').forEach(m => m.classList.remove('open'));
});

// ── Status Tracking ────────────────────────────────────────
function setStatus(id, newStatus, useNoteInput = false) {
  const today = fmtDate(new Date());
  const existing = cdfiStatus[id] || {};
  const note = useNoteInput
    ? (document.getElementById('contact-note')?.value?.trim() || existing.note || '')
    : existing.note || '';

  const next = { ...existing, note };
  if (newStatus === 'contacted') {
    next.status = 'contacted';
    next.contactedDate = today;
  } else if (newStatus === 'responded') {
    next.status = 'responded';
    next.respondedDate = today;
    if (!next.contactedDate) next.contactedDate = today;
  } else if (newStatus === 'closed') {
    next.status = 'closed';
    next.closedDate = today;
  }
  cdfiStatus[id] = next;
  localStorage.setItem('amerinet_cdfi_status', JSON.stringify(cdfiStatus));
  renderList();
  renderDetail();
}

function clearStatus(id) {
  if (!confirm('Clear status for this CDFI?')) return;
  delete cdfiStatus[id];
  localStorage.setItem('amerinet_cdfi_status', JSON.stringify(cdfiStatus));
  renderList();
  renderDetail();
}

// ── Email Modal ────────────────────────────────────────────
function saveSenderSettings() {
  senderSettings.name = document.getElementById('sender-name').value.trim();
  senderSettings.title = document.getElementById('sender-title').value.trim();
  localStorage.setItem('amerinet_sender_settings', JSON.stringify(senderSettings));
}

async function openEmailModal(cdfiId, contactIdx) {
  const c = CDFIS.find(x => x.id === cdfiId);
  const contact = c.contacts[contactIdx];
  currentEmailData = { cdfi: c, contact };

  const firstName = contact.name.split(' ')[0];
  document.getElementById('modal-title').textContent = `Draft Email — ${contact.name}`;
  document.getElementById('email-to').value = contact.email ? `${contact.name} <${contact.email}>` : contact.name;
  document.getElementById('email-subject').value = `Quick intro — AmeriNat & ${c.name}`;
  document.getElementById('sender-name').value = senderSettings.name || '';
  document.getElementById('sender-title').value = senderSettings.title || '';
  document.getElementById('email-custom-instructions').value = '';
  document.getElementById('email-body').value = '';
  document.getElementById('email-loading').style.display = 'flex';
  document.getElementById('modal-overlay').style.display = 'flex';

  await generateEmailBody(c, contact, firstName);
}

async function generateEmailBody(c, contact, firstName) {
  // Pulled live from the modal so edits (sender identity, per-email instructions)
  // are picked up on both the initial draft and every "Regenerate".
  saveSenderSettings();
  const senderName = document.getElementById('sender-name').value.trim();
  const senderTitle = document.getElementById('sender-title').value.trim();
  const customInstructions = document.getElementById('email-custom-instructions').value.trim();
  const signOff = senderName ? (senderTitle ? `${senderName}\n${senderTitle}` : senderName) : '[Your Name]';

  const prompt = `You are a business development professional at AmeriNat — a national specialty loan servicer that supports CDFIs and community lenders with loan servicing, technology, and back-office operations. AmeriNat's tagline is "Excellence in Loan Servicing." You are writing a warm, personable, human-sounding intro email to a CDFI leader. This is a real first-touch email, not a generic blast.

Recipient:
- ${contact.name}, ${contact.title} at ${c.name}
- ${c.city}, ${c.state}
- First name to use in the greeting: ${firstName}

About the CDFI:
- Total assets/portfolio: ${c.aum ? formatAUM(c.aum) + ' (' + getSizeLabel(c.aum) + ' CDFI)' : 'unknown'}
- Focus areas: ${c.focus.join(', ') || 'community lending'}
- Originating loans: ${c.lending ? 'Yes' : 'No'}
- Servicing loans in-house: ${c.servicing ? 'Yes' : 'No'}
- In-house ops: ${c.inHouse ? 'Yes' : 'No / unknown'}
- Mission (if known): ${c.mission || 'not on file'}

Write the email body ONLY (no subject line). Required style and structure:

1. Open with: "Hi, ${firstName}!" — exactly that, including the comma and exclamation point.
2. One sentence that shows you actually know what they do — name a specific focus area or community they serve, in plain language. Sound like you've poked around their site for five minutes, not like a template.
3. One short paragraph explaining who AmeriNat is in human terms — we help CDFIs scale their mission without scaling the back office. Tie it loosely to something specific about their portfolio (e.g. they originate but don't service in-house → mention freeing up time; large AUM → mention scaling capacity; small/growing → mention building infrastructure without hiring).
4. One specific, low-friction ask: a 20-minute call in the next couple of weeks. Phrase it casually, not corporate.
5. Sign off with exactly:
Looking forward to connecting! Best,
${signOff}
AmeriNat | Excellence in Loan Servicing

Voice rules — these matter:
- Sound like a real person who is genuinely curious about their work, not a sales bot.
- Contractions are fine (we're, you're, I'd).
- No "I hope this email finds you well." No "circle back." No corporate filler.
- Keep it under 160 words. Short paragraphs. No bullet points. No markdown.
- Do NOT mention the recipient's title or last name in the greeting — just "Hi, ${firstName}!"${customInstructions ? `

Additional instructions from the sender for this specific email — follow these as well, and let them take priority over the general voice rules above if they conflict (but keep the required greeting and sign-off format exactly as specified):
${customInstructions}` : ''}`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      })
    });
    const data = await response.json();
    const text = data.content.map(i => i.text || '').join('');
    document.getElementById('email-body').value = text;
  } catch (e) {
    document.getElementById('email-body').value = generateFallbackEmail(c, contact, firstName, signOff);
  }
  document.getElementById('email-loading').style.display = 'none';
}

function generateFallbackEmail(c, contact, firstName, signOff) {
  const focusBits = c.focus.slice(0, 2).join(' and ') || 'community lending';
  return `Hi, ${firstName}!

I've been reading about ${c.name}'s work in ${focusBits} across ${c.city} — really meaningful stuff, especially given how much capital you're moving into communities that traditional banks overlook.

I'm with AmeriNat. We're a specialty loan servicer that helps CDFIs scale their mission without growing the back office — handling servicing, portfolio tech, and the operational pieces so your team can stay focused on borrowers and impact. Given ${c.name}'s size and focus, I think there could be a useful conversation here.

Would you have 20 minutes in the next couple of weeks for a quick call? Happy to work around your schedule.

Looking forward to connecting! Best,
${signOff}
AmeriNat | Excellence in Loan Servicing`;
}

async function regenerateEmail() {
  if (!currentEmailData) return;
  document.getElementById('email-body').value = '';
  document.getElementById('email-loading').style.display = 'flex';
  const firstName = currentEmailData.contact.name.split(' ')[0];
  await generateEmailBody(currentEmailData.cdfi, currentEmailData.contact, firstName);
}

function openMail() {
  const contact = currentEmailData?.contact;
  const to = encodeURIComponent(contact?.email || '');
  const subject = encodeURIComponent(document.getElementById('email-subject').value);
  const body = encodeURIComponent(document.getElementById('email-body').value);
  window.open(`mailto:${to}?subject=${subject}&body=${body}`, '_self');
}

function closeModal() {
  document.getElementById('modal-overlay').style.display = 'none';
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
}

// ── Research Contacts (AI) ────────────────────────────────
async function researchContacts(id) {
  const c = CDFIS.find(x => x.id === id);
  if (!c) return;

  // Open the email modal-like overlay reused for output
  const banner = document.querySelector('.detail-header');
  let statusEl = document.getElementById('research-status');
  if (!statusEl) {
    statusEl = document.createElement('div');
    statusEl.id = 'research-status';
    statusEl.className = 'research-status';
    banner.appendChild(statusEl);
  }
  statusEl.innerHTML = `<div class="spinner"></div><span>Researching leadership for ${c.name}...</span>`;

  const prompt = `You are helping a business development team at AmeriNat (a CDFI loan servicer) build an outreach list. Identify the most likely senior leadership contacts at the following CDFI. Use only widely-known public information; do NOT fabricate emails.

CDFI:
- Name: ${c.name}
- City: ${c.city}, ${c.state}
- Type: ${c.type || 'CDFI'}
- Focus: ${c.focus.join(', ') || 'community lending'}

Return STRICT JSON only — no commentary, no markdown fences. Use this shape:
{
  "website": "domain.org or null",
  "contacts": [
    { "name": "Full Name", "title": "Executive Director", "email": "name@domain.org or null", "confidence": "high|medium|low" }
  ]
}

Include 1–3 contacts maximum, prioritizing CEO/President, Executive Director, then CFO. If you don't know a real name, return an empty contacts array — never invent. If you don't know an email, set it to null. Confidence reflects how sure you are this person currently holds the role.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 800,
        messages: [{ role: 'user', content: prompt }]
      })
    });
    const data = await response.json();
    const text = data.content.map(i => i.text || '').join('').trim();
    // Strip code fences if Claude returned any
    const cleaned = text.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
    const parsed = JSON.parse(cleaned);

    if (parsed.website && !c.website) c.website = parsed.website;
    const proposed = (parsed.contacts || []).filter(p => p && p.name);

    if (!proposed.length) {
      statusEl.innerHTML = `<span style="color:var(--text-muted)">No reliable contacts found. Try editing manually.</span>`;
      setTimeout(() => statusEl.remove(), 4000);
      return;
    }

    // Show review UI to accept proposed contacts
    statusEl.innerHTML = `
      <div class="research-review">
        <div class="research-review-title">AI suggested ${proposed.length} contact${proposed.length > 1 ? 's' : ''}:</div>
        ${proposed.map((p, i) => `
          <label class="research-row">
            <input type="checkbox" data-research-idx="${i}" checked />
            <div>
              <div><strong>${p.name}</strong> · ${p.title || ''}</div>
              <div style="font-size:11px;color:var(--text-muted)">
                ${p.email ? p.email : '<em>no email — verify manually</em>'}
                ${p.confidence ? ' · confidence: ' + p.confidence : ''}
              </div>
            </div>
          </label>
        `).join('')}
        <div class="research-actions">
          <button class="btn-secondary" onclick="document.getElementById('research-status').remove()">Discard</button>
          <button class="btn-primary" onclick="acceptResearchedContacts(${c.id}, ${JSON.stringify(JSON.stringify(proposed))})">Add Selected</button>
        </div>
      </div>`;
  } catch (e) {
    statusEl.innerHTML = `<span style="color:#c0392b">Research failed: ${e.message}. Try again or add contacts manually.</span>`;
  }
}

function acceptResearchedContacts(id, proposedJsonStr) {
  const c = CDFIS.find(x => x.id === id);
  if (!c) return;
  const proposed = JSON.parse(proposedJsonStr);
  const checked = [...document.querySelectorAll('input[data-research-idx]:checked')]
    .map(el => proposed[parseInt(el.dataset.researchIdx)])
    .filter(Boolean);
  checked.forEach(p => {
    const ac = getAvatarColor(p.name);
    c.contacts.push({
      name: p.name,
      title: p.title || '',
      email: p.email || '',
      avatar: initials(p.name),
      color: ac.bg,
      textColor: ac.text
    });
  });
  c.isRoster = false;

  // Persist as a custom override
  const customIdx = customCDFIs.findIndex(x => x.id === id);
  if (customIdx !== -1) customCDFIs[customIdx] = c;
  else customCDFIs.push(c);
  localStorage.setItem('amerinet_custom_cdfis', JSON.stringify(customCDFIs));

  document.getElementById('research-status')?.remove();
  renderList();
  renderDetail();
}

// ── Add / Edit CDFI Modal ──────────────────────────────────
const FOCUS_OPTIONS = ['Small Business', 'Women', 'BIPOC', 'Housing', 'Rural', 'Education', 'Agriculture', 'Veterans', 'Health', 'Environment'];

function openAddModal() {
  newContactsList = [];
  document.getElementById('add-modal-title').textContent = 'Add New CDFI';
  renderAddForm(null);
  document.getElementById('add-modal-overlay').style.display = 'flex';
}

function openEditModal(id) {
  const c = CDFIS.find(x => x.id === id);
  newContactsList = c ? [...c.contacts.map(ct => ({ ...ct }))] : [];
  document.getElementById('add-modal-title').textContent = 'Edit CDFI';
  renderAddForm(c);
  document.getElementById('add-modal-overlay').style.display = 'flex';
}

function renderAddForm(c) {
  const body = document.getElementById('add-modal-body');
  body.innerHTML = `
    <div class="form-grid">
      <div class="form-section-title">Organization Info</div>

      <div class="form-group full">
        <label>Organization Name *</label>
        <input type="text" id="f-name" value="${c ? c.name : ''}" placeholder="e.g. Accion Opportunity Fund" />
      </div>
      <div class="form-group">
        <label>City *</label>
        <input type="text" id="f-city" value="${c ? c.city : ''}" placeholder="e.g. Chicago" />
      </div>
      <div class="form-group">
        <label>State *</label>
        <input type="text" id="f-state" maxlength="2" value="${c ? c.state : ''}" placeholder="e.g. IL" style="text-transform:uppercase" />
      </div>
      <div class="form-group">
        <label>CDFI Type</label>
        <select id="f-type">
          <option value="">— Select —</option>
          <option value="Loan Fund" ${c && c.type === 'Loan Fund' ? 'selected' : ''}>Loan Fund</option>
          <option value="Bank or Thrift" ${c && c.type === 'Bank or Thrift' ? 'selected' : ''}>Bank or Thrift</option>
          <option value="Credit Union" ${c && c.type === 'Credit Union' ? 'selected' : ''}>Credit Union</option>
          <option value="Bank Holding Company" ${c && c.type === 'Bank Holding Company' ? 'selected' : ''}>Bank Holding Company</option>
          <option value="Venture Capital Fund" ${c && c.type === 'Venture Capital Fund' ? 'selected' : ''}>Venture Capital Fund</option>
        </select>
      </div>
      <div class="form-group">
        <label>Assets Under Management ($)</label>
        <input type="number" id="f-aum" value="${c ? c.aum : ''}" placeholder="e.g. 50000000" />
      </div>
      <div class="form-group">
        <label>Website</label>
        <input type="text" id="f-website" value="${c ? c.website : ''}" placeholder="e.g. mycdfi.org" />
      </div>
      <div class="form-group full">
        <label>Mission Statement</label>
        <textarea id="f-mission" placeholder="Brief description of the organization's mission...">${c ? c.mission : ''}</textarea>
      </div>

      <div class="form-section-title">Focus Areas</div>
      <div class="form-group full">
        <div class="focus-checkboxes">
          ${FOCUS_OPTIONS.map(f => `
            <label class="checkbox-row">
              <input type="checkbox" name="focus" value="${f}" ${c && c.focus.includes(f) ? 'checked' : ''} />
              ${f}
            </label>
          `).join('')}
        </div>
      </div>

      <div class="form-section-title">Loan Portfolio Operations</div>
      <div class="form-group full">
        <div class="checkbox-group">
          <label class="checkbox-row"><input type="checkbox" id="f-lending" ${c && c.lending ? 'checked' : ''} /> Originating Loans</label>
          <label class="checkbox-row"><input type="checkbox" id="f-servicing" ${c && c.servicing ? 'checked' : ''} /> Loan Servicing</label>
          <label class="checkbox-row"><input type="checkbox" id="f-inhouse" ${c && c.inHouse ? 'checked' : ''} /> In-House Operations</label>
        </div>
      </div>

      <div class="form-section-title">Leadership Contacts</div>
      <div class="form-group full" id="contacts-list-container">
        ${renderContactEntries()}
        <div class="contact-add-row">
          <input type="text" id="nc-name" placeholder="Full name" />
          <input type="text" id="nc-title" placeholder="Title" />
          <input type="text" id="nc-email" placeholder="Email" />
          <button class="btn-add-contact" onclick="addNewContact()">+ Add</button>
        </div>
      </div>
    </div>
    ${c ? `<div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border);display:flex;justify-content:flex-start"><button class="btn-danger" onclick="deleteCDFI(${c.id})">Delete CDFI</button></div>` : ''}
    <input type="hidden" id="f-editing-id" value="${c ? c.id : ''}" />
  `;
}

function renderContactEntries() {
  return newContactsList.map((ct, i) => `
    <div class="contact-entry">
      <div class="contact-entry-info">
        <span class="contact-entry-name">${ct.name}</span>
        <span style="margin:0 6px;color:var(--text-subtle)">·</span>
        <span class="contact-entry-role">${ct.title}</span>
        ${ct.email ? `<span style="margin:0 6px;color:var(--text-subtle)">·</span><span style="color:var(--navy);font-size:11px">${ct.email}</span>` : ''}
      </div>
      <button class="btn-remove-contact" onclick="removeContact(${i})">×</button>
    </div>
  `).join('');
}

function addNewContact() {
  const name = document.getElementById('nc-name').value.trim();
  const title = document.getElementById('nc-title').value.trim();
  const email = document.getElementById('nc-email').value.trim();
  if (!name) return;
  const ac = getAvatarColor(name);
  newContactsList.push({ name, title, email, avatar: initials(name), color: ac.bg, textColor: ac.text });
  document.getElementById('nc-name').value = '';
  document.getElementById('nc-title').value = '';
  document.getElementById('nc-email').value = '';
  refreshContactList();
}

function removeContact(idx) {
  newContactsList.splice(idx, 1);
  refreshContactList();
}

function refreshContactList() {
  const container = document.getElementById('contacts-list-container');
  const addRow = container.querySelector('.contact-add-row');
  container.innerHTML = renderContactEntries();
  container.appendChild(addRow);
}

function saveNewCDFI() {
  const name = document.getElementById('f-name').value.trim();
  const city = document.getElementById('f-city').value.trim();
  const state = document.getElementById('f-state').value.trim().toUpperCase();
  const aum = parseFloat(document.getElementById('f-aum').value) || 0;
  if (!name || !city || !state) { alert('Please fill in Name, City, and State.'); return; }

  const focus = [...document.querySelectorAll('input[name="focus"]:checked')].map(el => el.value);
  const mission = document.getElementById('f-mission').value.trim();
  const website = document.getElementById('f-website').value.trim();
  const type = document.getElementById('f-type').value;
  const lending = document.getElementById('f-lending').checked;
  const servicing = document.getElementById('f-servicing').checked;
  const inHouse = document.getElementById('f-inhouse').checked;
  const editingId = document.getElementById('f-editing-id').value;

  if (editingId) {
    const id = parseInt(editingId);
    const idx = CDFIS.findIndex(x => x.id === id);
    if (idx !== -1) {
      CDFIS[idx] = { ...CDFIS[idx], name, city, state, aum, focus, mission, website, type, lending, servicing, inHouse, contacts: newContactsList, isRoster: false };
      const customIdx = customCDFIs.findIndex(x => x.id === id);
      if (customIdx !== -1) customCDFIs[customIdx] = CDFIS[idx];
      else customCDFIs.push(CDFIS[idx]);
    }
  } else {
    const newId = Math.max(...CDFIS.map(x => x.id), 0) + 1;
    const newCDFI = { id: newId, name, city, state, aum, focus, mission, website, type, lending, servicing, inHouse, contacts: newContactsList };
    CDFIS.push(newCDFI);
    customCDFIs.push(newCDFI);
    selectedId = newId;
  }

  localStorage.setItem('amerinet_custom_cdfis', JSON.stringify(customCDFIs));
  closeAddModal();
  refreshStateFilter();
  renderList();
  renderDetail();
}

function deleteCDFI(id) {
  if (!confirm('Delete this CDFI permanently?')) return;
  CDFIS = CDFIS.filter(x => x.id !== id);
  customCDFIs = customCDFIs.filter(x => x.id !== id);
  localStorage.setItem('amerinet_custom_cdfis', JSON.stringify(customCDFIs));
  if (selectedId === id) selectedId = null;
  closeAddModal();
  refreshStateFilter();
  renderList();
  document.getElementById('detail-panel').innerHTML = '<div class="detail-empty"><div class="empty-icon-large">🏦</div><div class="empty-title">Select a CDFI</div><div class="empty-sub">Click any organization to view details</div></div>';
}

function closeAddModal() {
  document.getElementById('add-modal-overlay').style.display = 'none';
}

function handleAddOverlayClick(e) {
  if (e.target === document.getElementById('add-modal-overlay')) closeAddModal();
}

function refreshStateFilter() {
  const sel = document.getElementById('state-filter');
  const current = sel.value;
  while (sel.options.length > 1) sel.remove(1);
  const states = [...new Set(CDFIS.map(c => c.state))].sort();
  states.forEach(s => { const o = document.createElement('option'); o.value = s; o.textContent = s; sel.appendChild(o); });
  sel.value = current;
}

// ── Bulk Import ────────────────────────────────────────────
function openBulkImport() {
  document.getElementById('bulk-import-text').value = '';
  document.getElementById('bulk-import-status').textContent = '';
  document.getElementById('bulk-import-overlay').style.display = 'flex';
}
function closeBulkImport() {
  document.getElementById('bulk-import-overlay').style.display = 'none';
}
function handleBulkOverlayClick(e) {
  if (e.target === document.getElementById('bulk-import-overlay')) closeBulkImport();
}

function runBulkImport() {
  const raw = document.getElementById('bulk-import-text').value.trim();
  if (!raw) return;
  const lines = raw.split('\n').map(l => l.trim()).filter(Boolean);
  const existingNames = new Set(CDFIS.map(c => c.name.toLowerCase().trim()));
  let added = 0, skipped = 0;
  let nextId = Math.max(...CDFIS.map(x => x.id), 0) + 1;

  lines.forEach(line => {
    // Skip header
    if (/^name\s*,/i.test(line)) return;
    const cells = line.split(',').map(s => s.trim());
    const [name, city, state, type, focusStr] = cells;
    if (!name || !city || !state) { skipped++; return; }
    if (existingNames.has(name.toLowerCase())) { skipped++; return; }
    const focus = focusStr ? focusStr.split(/[;|]/).map(f => f.trim()).filter(Boolean) : [];
    const newCDFI = {
      id: nextId++,
      name, city, state: state.toUpperCase(),
      aum: 0,
      focus,
      mission: '',
      lending: true, servicing: false, inHouse: false,
      website: '',
      type: type || 'Loan Fund',
      contacts: []
    };
    CDFIS.push(newCDFI);
    customCDFIs.push(newCDFI);
    existingNames.add(name.toLowerCase());
    added++;
  });

  localStorage.setItem('amerinet_custom_cdfis', JSON.stringify(customCDFIs));
  document.getElementById('bulk-import-status').textContent = `Added ${added} CDFI${added !== 1 ? 's' : ''}${skipped ? ', skipped ' + skipped + ' (duplicates or invalid)' : ''}.`;
  refreshStateFilter();
  renderList();
}

// ── Excel Import (full master file) ────────────────────────
let pendingExcelImport = null;

function openExcelImport() {
  document.getElementById('excel-file-input').click();
}

function handleExcelOverlayClick(e) {
  if (e.target === document.getElementById('excel-import-overlay')) closeExcelImport();
}

function closeExcelImport() {
  document.getElementById('excel-import-overlay').style.display = 'none';
  pendingExcelImport = null;
  document.getElementById('excel-file-input').value = '';
}

function handleExcelFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (typeof XLSX === 'undefined') {
    alert('Excel library failed to load. Check your internet connection and refresh.');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const wb = XLSX.read(e.target.result, { type: 'array' });
      const sheetName = wb.SheetNames.find(n => /master/i.test(n)) || wb.SheetNames[0];
      const sheet = wb.Sheets[sheetName];
      const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' });

      // Map rows to CDFI schema
      const parsed = rows.map((r, i) => {
        const contacts = [];
        for (let n = 1; n <= 3; n++) {
          const name = (r[`Contact ${n} Name`] || '').toString().trim();
          if (!name) continue;
          contacts.push({
            name,
            title: (r[`Contact ${n} Title`] || '').toString().trim(),
            email: (r[`Contact ${n} Email`] || '').toString().trim(),
            phone: (r[`Contact ${n} Phone`] || '').toString().trim()
          });
        }
        const focusRaw = (r['Focus Areas'] || '').toString();
        const focus = focusRaw.split(/[,;|]/).map(s => s.trim()).filter(Boolean);
        const aumRaw = r['AUM ($)'] || r['AUM'] || 0;
        const aum = typeof aumRaw === 'number' ? aumRaw : parseInt(String(aumRaw).replace(/[^0-9]/g, ''), 10) || 0;
        let website = (r['Website'] || '').toString().trim();
        website = website.replace(/^https?:\/\//, '').replace(/\/+$/, '');
        return {
          id: i + 1,
          name: (r['Name'] || '').toString().trim(),
          city: (r['City'] || '').toString().trim(),
          state: (r['State'] || '').toString().trim().toUpperCase(),
          aum,
          focus,
          mission: (r['Mission'] || '').toString().trim(),
          lending: String(r['Originating Loans'] || 'Yes').toLowerCase().startsWith('y'),
          servicing: String(r['Loan Servicing'] || 'No').toLowerCase().startsWith('y'),
          inHouse: String(r['In-House Operations'] || 'No').toLowerCase().startsWith('y'),
          website,
          type: (r['CDFI Type'] || '').toString().trim(),
          contacts
        };
      }).filter(r => r.name);

      const withContacts = parsed.filter(r => r.contacts.length > 0).length;
      const withAum = parsed.filter(r => r.aum > 0).length;

      pendingExcelImport = parsed;

      document.getElementById('excel-import-body').innerHTML = `
        <div style="font-size:13px;line-height:1.7;color:var(--text)">
          <div style="margin-bottom:14px;padding:12px 14px;background:var(--navy-bg);border-radius:8px">
            <div style="font-weight:600;color:var(--navy);margin-bottom:6px">📄 ${file.name}</div>
            <div style="color:var(--text-muted);font-size:12px">Sheet: <strong>${sheetName}</strong></div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 16px;margin-bottom:14px">
            <div><strong style="color:var(--navy);font-size:18px">${parsed.length}</strong><br><span style="font-size:11px;color:var(--text-muted)">CDFIs in file</span></div>
            <div><strong style="color:var(--green-text);font-size:18px">${withContacts}</strong><br><span style="font-size:11px;color:var(--text-muted)">With at least one contact</span></div>
            <div><strong style="color:var(--green-text);font-size:18px">${withAum}</strong><br><span style="font-size:11px;color:var(--text-muted)">With AUM data</span></div>
            <div><strong style="color:var(--gold-deep);font-size:18px">${parsed.length - withContacts}</strong><br><span style="font-size:11px;color:var(--text-muted)">Missing contacts</span></div>
          </div>
          <div style="padding:10px 12px;background:var(--gold-bg);border:1px solid var(--amber-border);border-radius:8px;font-size:12px;color:var(--amber-text)">
            <strong>Heads up:</strong> Importing will replace your current dataset of ${CDFIS.length} CDFIs.
            Your status tracking (contacted/responded/etc.) and notes will be preserved when names match.
          </div>
        </div>
      `;
      document.getElementById('excel-confirm-btn').disabled = false;
      document.getElementById('excel-confirm-btn').textContent = `Import ${parsed.length} CDFIs`;
      document.getElementById('excel-import-overlay').style.display = 'flex';
    } catch (err) {
      alert('Failed to parse Excel file: ' + err.message);
    }
  };
  reader.readAsArrayBuffer(file);
}

function confirmExcelImport() {
  if (!pendingExcelImport) return;

  // Preserve status tracking by name match
  const oldStatusByName = {};
  CDFIS.forEach(c => {
    if (cdfiStatus[c.id]) oldStatusByName[c.name.toLowerCase().trim()] = cdfiStatus[c.id];
  });

  // Replace dataset
  CDFIS = pendingExcelImport.map(c => ({ ...c }));
  customCDFIs = []; // master replaces all, including custom adds

  // Re-key status by new IDs
  const newStatus = {};
  CDFIS.forEach(c => {
    const old = oldStatusByName[c.name.toLowerCase().trim()];
    if (old) newStatus[c.id] = old;
  });
  cdfiStatus = newStatus;

  localStorage.setItem('amerinet_master_cdfis', JSON.stringify(CDFIS));
  localStorage.setItem('amerinet_custom_cdfis', JSON.stringify(customCDFIs));
  localStorage.setItem('amerinet_cdfi_status', JSON.stringify(cdfiStatus));

  closeExcelImport();
  selectedId = null;
  refreshStateFilter();
  renderList();
  renderHeaderStats();
  document.getElementById('detail-panel').innerHTML = '<div class="detail-empty"><div class="empty-icon-large">✓</div><div class="empty-title">Imported ' + CDFIS.length + ' CDFIs</div><div class="empty-sub">Your master dataset is now live. Status tracking has been preserved where names matched.</div></div>';
}

// ── Toolbar buttons ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const toolbar = document.querySelector('.toolbar');

  const xlsxBtn = document.createElement('button');
  xlsxBtn.className = 'add-btn';
  xlsxBtn.textContent = '📊 Import Excel';
  xlsxBtn.onclick = openExcelImport;
  toolbar.appendChild(xlsxBtn);

  const importBtn = document.createElement('button');
  importBtn.className = 'add-btn';
  importBtn.textContent = '⤓ Import CSV';
  importBtn.onclick = openBulkImport;
  toolbar.appendChild(importBtn);

  const addBtn = document.createElement('button');
  addBtn.className = 'add-btn';
  addBtn.textContent = '+ Add CDFI';
  addBtn.onclick = openAddModal;
  toolbar.appendChild(addBtn);
});

// ── Event Listeners ────────────────────────────────────────
document.getElementById('search-input').addEventListener('input', renderList);
document.getElementById('state-filter').addEventListener('change', renderList);
document.getElementById('size-filter').addEventListener('change', renderList);
document.getElementById('focus-filter').addEventListener('change', renderList);

// ── Init ───────────────────────────────────────────────────
initStateFilter();
renderList();
renderHeaderStats();
