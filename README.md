# AmeriNat CDFI Intelligence CRM

A searchable, sortable business development database for CDFIs across the country — built for AmeriNat's outreach team.

## Features

- **812 CDFIs out of the box** — every entry has uniform fields: AUM, size, CDFI type, focus areas, leadership contacts (CEO / President / ED / CFO), website, phone. Sourced from your March 2026 prospect file.
- **Import from Excel** — refresh the entire dataset by uploading a new master XLSX (use the included `CDFI_Master_List.xlsx` as the schema reference). Status tracking and notes carry over by name match.
- **Search & Filter** — by name, city, focus area, state, size, or status
- **Four-stage status tracking** — Not contacted, Contacted, Responded, Follow-up needed (auto-flags any contact >14 days with no response), Closed / not interested
- **CDFI Profiles** — AUM, mission, focus areas, CDFI type, and loan portfolio operations at a glance
- **Leadership Contacts** — click any contact to generate a personalized AI introduction email
- **AI Email Drafting** — warm, human-sounding intro emails (opens "Hi, FirstName!", signs off "Looking forward to connecting! Best,") tuned to each CDFI's focus and portfolio
- **Research Contacts with AI** — for any roster entry without contacts on file, click "Research with AI" and Claude will suggest the most likely CEO / Executive Director / CFO with confidence ratings
- **Bulk Import** — paste a CSV of CDFIs (Name, City, State, Type, Focus) to add them in one shot
- **Add/Edit CDFIs** — add new organizations or update existing records directly in the app

---

## Deploying to GitHub Pages (5 minutes)

### Step 1 — Create a new GitHub repository

1. Go to [github.com](https://github.com) and sign in
2. Click **New repository** (the green button or the `+` icon)
3. Name it something like `amerinet-cdfi-crm`
4. Set it to **Public** (required for free GitHub Pages)
5. Click **Create repository**

### Step 2 — Upload the files

1. On your new repository page, click **uploading an existing file**
2. Drag and drop all four files into the upload area:
   - `index.html`
   - `style.css`
   - `app.js`
   - `data.js`
3. Scroll down and click **Commit changes**

### Step 3 — Enable GitHub Pages

1. Go to your repository's **Settings** tab
2. In the left sidebar, click **Pages**
3. Under "Source", select **Deploy from a branch**
4. Under "Branch", select **main** and keep the folder as `/ (root)`
5. Click **Save**

### Step 4 — Access your app

After about 1–2 minutes, GitHub will show you a URL like:
```
https://yourusername.github.io/amerinet-cdfi-crm/
```

Bookmark that URL — it's your live app!

---

## Adding More CDFIs

**Option A — In-app (easiest):** Use the `+ Add CDFI` button in the toolbar. New entries are saved to your browser and persist across visits.

**Option B — Edit data.js:** Open `data.js` and add a new entry to the `CDFI_DATA` array following the existing format, then re-upload to GitHub.

## Updating Contacts

Click **Edit** on any CDFI's detail page to update leadership contacts, AUM, focus areas, or any other field.

## Notes

- **Outreach tracking** (contacted status and notes) is stored in your browser's localStorage. It will persist on the device/browser you use, but won't sync across devices.
- The **AI email drafting** uses the Anthropic API. This is already configured and works out of the box.
- If you want to share the CRM with your team, each person's contacted tracking will be independent on their own browser.

---

*Built for AmeriNat Business Development*
