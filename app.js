// app.js — AmeriNat CDFI Intelligence CRM

// ── State ──────────────────────────────────────────────────
let CDFIS = [...CDFI_DATA];
let contactedCDFIs = JSON.parse(localStorage.getItem('amerinet_contacted') || '{}');
let customCDFIs = JSON.parse(localStorage.getItem('amerinet_custom_cdfis') || '[]');
let selectedId = null;
let showContacted = false;
let showNotContacted = true;
let currentEmailData = null;
let newContactsList = [];

// Merge custom CDFIs
if (customCDFIs.length) {
  CDFIS = [...CDFIS, ...customCDFIs];
}

// ── Utilities ──────────────────────────────────────────────
function formatAUM(n) {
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
    const contacted = !!contactedCDFIs[c.id];
    if (!showContacted && contacted) return false;
    if (!showNotContacted && !contacted) return false;
    if (state && c.state !== state) return false;
    if (size && getSize(c.aum) !== size) return false;
    if (focus && !c.focus.includes(focus)) return false;
    if (search) {
      const haystack = [c.name, c.city, c.state, c.mission, ...c.focus].join(' ').toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    return true;
  });
}

function toggleContactedFilter() {
  showContacted = !showContacted;
  document.getElementById('contacted-filter').classList.toggle('active', showContacted);
  renderList();
}

function toggleNotContactedFilter() {
  showNotContacted = !showNotContacted;
  document.getElementById('not-contacted-filter').classList.toggle('active', showNotContacted);
  renderList();
}

// ── Render List ────────────────────────────────────────────
function renderList() {
  const filtered = getFiltered();
  const panel = document.getElementById('list-panel');
  document.getElementById('results-count').textContent = `${filtered.length} of ${CDFIS.length}`;

  if (!filtered.length) {
    panel.innerHTML = '<div class="empty-state">No CDFIs match your current filters.<br>Try adjusting your search or filters.</div>';
    return;
  }

  panel.innerHTML = filtered.map(c => {
    const contacted = contactedCDFIs[c.id];
    return `<div class="cdfi-card${selectedId === c.id ? ' selected' : ''}" onclick="selectCDFI(${c.id})">
      <div class="cdfi-card-header">
        <div style="min-width:0">
          <div class="cdfi-name">${c.name}</div>
          <div class="cdfi-location">${c.city}, ${c.state}</div>
        </div>
        <div class="card-right">
          <div class="card-aum">${formatAUM(c.aum)}</div>
          <div class="card-size">${getSizeLabel(c.aum)}</div>
        </div>
      </div>
      <div class="card-badges">
        ${c.focus.slice(0, 3).map(f => `<span class="badge badge-focus">${f}</span>`).join('')}
        ${contacted
          ? `<span class="badge badge-contacted">✓ Contacted ${contacted.date}</span>`
          : `<span class="badge badge-not-contacted">Not contacted</span>`}
      </div>
    </div>`;
  }).join('');

  renderHeaderStats();
}

function renderHeaderStats() {
  const contactedCount = Object.keys(contactedCDFIs).length;
  document.getElementById('header-stats').innerHTML = `
    <div class="hstat"><div class="hstat-num">${CDFIS.length}</div><div class="hstat-label">Total CDFIs</div></div>
    <div class="hstat"><div class="hstat-num">${contactedCount}</div><div class="hstat-label">Contacted</div></div>
    <div class="hstat"><div class="hstat-num">${CDFIS.length - contactedCount}</div><div class="hstat-label">Remaining</div></div>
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
  const contacted = contactedCDFIs[c.id];
  const panel = document.getElementById('detail-panel');

  panel.innerHTML = `
    <div class="detail-header">
      <div class="detail-header-row">
        <div style="min-width:0">
          <div class="detail-name">${c.name}</div>
          <div class="detail-meta">
            <span>${c.city}, ${c.state}</span>
            <span>·</span>
            <a href="https://${c.website}" target="_blank" rel="noopener">${c.website}</a>
          </div>
        </div>
        <div class="header-actions">
          <button class="contact-status-btn btn-edit" onclick="openEditModal(${c.id})">Edit</button>
          <button class="contact-status-btn ${contacted ? 'btn-already-contacted' : 'btn-mark-contacted'}" onclick="toggleContacted(${c.id})">
            ${contacted ? '✓ Contacted' : 'Mark Contacted'}
          </button>
        </div>
      </div>
      ${contacted
        ? `<div style="margin-top:8px"><span class="contacted-log">Last contact: ${contacted.date}${contacted.note ? ' — ' + contacted.note : ''}</span></div>`
        : `<div class="note-row">
            <input class="note-input" id="contact-note" placeholder="Add a note (optional)..." />
            <button class="btn-save-note" onclick="markContactedWithNote(${c.id})">Save & Mark Contacted</button>
          </div>`}
    </div>

    <div class="detail-body">
      <div class="section">
        <div class="section-title">Mission</div>
        <div class="mission-text">${c.mission}</div>
      </div>

      <div class="section">
        <div class="section-title">Financial Overview</div>
        <div class="info-grid">
          <div class="info-card"><div class="info-label">Assets Under Management</div><div class="info-value large">${formatAUM(c.aum)}</div></div>
          <div class="info-card"><div class="info-label">Organization Size</div><div class="info-value large">${getSizeLabel(c.aum)}</div></div>
        </div>
      </div>

      <div class="section">
        <div class="section-title">Focus Areas</div>
        <div class="focus-tags">${c.focus.map(f => `<span class="${getTagClass(f)}">${f}</span>`).join('')}</div>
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
        ${c.contacts.map((p, i) => {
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
        }).join('')}
      </div>
    </div>
  `;
}

// ── Contacted Tracking ─────────────────────────────────────
function toggleContacted(id) {
  if (contactedCDFIs[id]) {
    if (!confirm('Remove contacted status from this CDFI?')) return;
    delete contactedCDFIs[id];
  } else {
    contactedCDFIs[id] = { date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), note: '' };
  }
  localStorage.setItem('amerinet_contacted', JSON.stringify(contactedCDFIs));
  renderList();
  renderDetail();
}

function markContactedWithNote(id) {
  const note = document.getElementById('contact-note')?.value?.trim() || '';
  contactedCDFIs[id] = {
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    note
  };
  localStorage.setItem('amerinet_contacted', JSON.stringify(contactedCDFIs));
  renderList();
  renderDetail();
}

// ── Email Modal ────────────────────────────────────────────
async function openEmailModal(cdfiId, contactIdx) {
  const c = CDFIS.find(x => x.id === cdfiId);
  const contact = c.contacts[contactIdx];
  currentEmailData = { cdfi: c, contact };

  document.getElementById('modal-title').textContent = `Draft Email — ${contact.name}`;
  document.getElementById('email-to').value = contact.email ? `${contact.name} <${contact.email}>` : contact.name;
  document.getElementById('email-subject').value = `Introduction: AmeriNat & ${c.name}`;
  document.getElementById('email-body').value = '';
  document.getElementById('email-loading').style.display = 'flex';
  document.getElementById('modal-overlay').style.display = 'flex';

  await generateEmailBody(c, contact);
}

async function generateEmailBody(c, contact) {
  const prompt = `You are a business development professional at AmeriNat, a leading specialized loan servicer and technology provider for CDFI and community lending operations. Write a concise, warm, professional introduction email to ${contact.name}, ${contact.title} at ${c.name}, a CDFI based in ${c.city}, ${c.state}.

Key facts about this CDFI:
- Total assets/portfolio: ${formatAUM(c.aum)} (${getSizeLabel(c.aum)} CDFI)
- Focus areas: ${c.focus.join(', ')}
- Currently originating loans: ${c.lending ? 'Yes' : 'No'}
- Currently servicing loans: ${c.servicing ? 'Yes' : 'No'}
- In-house operations: ${c.inHouse ? 'Yes — they handle operations internally' : 'No — they likely outsource or need support'}
- Mission: ${c.mission}

AmeriNat provides loan servicing, portfolio management technology, and back-office solutions for CDFIs and community lenders, helping them scale their mission without adding operational overhead. We specialize in serving organizations like ${c.name}.

Write a tailored, specific email that:
1. References their actual focus areas and work
2. Makes a relevant connection to what AmeriNat can offer given their portfolio situation
3. Is under 200 words, conversational but professional
4. Ends with a specific ask for a 20-minute call
5. Does NOT use bold, markdown, or bullet points
6. Starts with "Dear ${contact.name},"
7. Signs off as a business development professional at AmeriNat (leave [Your Name] as placeholder)
8. Does NOT include a subject line in the body`;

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
    document.getElementById('email-body').value = generateFallbackEmail(c, contact);
  }
  document.getElementById('email-loading').style.display = 'none';
}

function generateFallbackEmail(c, contact) {
  return `Dear ${contact.name},

I hope this note finds you well. My name is [Your Name], and I'm reaching out from AmeriNat, a specialized loan servicing and technology partner for mission-driven community lenders.

I've been following ${c.name}'s work in ${c.focus.slice(0, 2).join(' and ')} lending across ${c.city} and the broader region, and I wanted to introduce AmeriNat as a potential partner. We work with CDFIs of all sizes to streamline loan servicing operations — helping teams spend less time on back-office work and more time serving borrowers.

Given ${c.name}'s portfolio size and focus, I think there could be a meaningful fit worth exploring.

Would you be open to a 20-minute call in the coming weeks to share what we do and hear more about your current operations?

Thank you for your time and your important work.

Warm regards,
[Your Name]
Business Development | AmeriNat
[Your Phone] | amerinatloan.com`;
}

async function regenerateEmail() {
  if (!currentEmailData) return;
  document.getElementById('email-body').value = '';
  document.getElementById('email-loading').style.display = 'flex';
  await generateEmailBody(currentEmailData.cdfi, currentEmailData.contact);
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
        <label>Assets Under Management ($) *</label>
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
  if (!name || !city || !state || !aum) { alert('Please fill in Name, City, State, and AUM.'); return; }

  const focus = [...document.querySelectorAll('input[name="focus"]:checked')].map(el => el.value);
  const mission = document.getElementById('f-mission').value.trim();
  const website = document.getElementById('f-website').value.trim();
  const lending = document.getElementById('f-lending').checked;
  const servicing = document.getElementById('f-servicing').checked;
  const inHouse = document.getElementById('f-inhouse').checked;
  const editingId = document.getElementById('f-editing-id').value;

  if (editingId) {
    const id = parseInt(editingId);
    const idx = CDFIS.findIndex(x => x.id === id);
    if (idx !== -1) {
      CDFIS[idx] = { ...CDFIS[idx], name, city, state, aum, focus, mission, website, lending, servicing, inHouse, contacts: newContactsList };
      // Persist custom edits
      const customIdx = customCDFIs.findIndex(x => x.id === id);
      if (customIdx !== -1) { customCDFIs[customIdx] = CDFIS[idx]; }
      else { customCDFIs.push(CDFIS[idx]); }
    }
  } else {
    const newId = Math.max(...CDFIS.map(x => x.id), 0) + 1;
    const newCDFI = { id: newId, name, city, state, aum, focus, mission, website, lending, servicing, inHouse, contacts: newContactsList };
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

// ── Toolbar button for Add CDFI ────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const toolbar = document.querySelector('.toolbar');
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
