# Recruitment AI – Calls dashboard

React + Vite build of the XN Portal **Calls** screen from the Recruitment AI Figma file, behind an admin sign-in.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173 and sign in with:

- Email: `admin@admin.com`
- Password: `admin@123`

The session lasts until the browser tab is closed (sessionStorage).

> The credentials are checked in the browser, so this login is for demos only. Move it to a server before real use.

## Structure

- `src/pages/LoginPage.jsx` – admin sign-in
- `src/pages/CallsPage.jsx` – the Calls screen (search, selection, pagination state)
- `src/components/` – Navbar, Sidebar, Tabs, Toolbar, CandidateTable, Pagination, Logo
- `src/data/candidates.js` – mock candidate data
- `src/assets/icons/` – SVGs exported from Figma
- `src/styles/global.css` – styles and design tokens

## Deploy with Docker

```bash
git clone https://github.com/xhangelo/recruitment-ai-dashboard.git
cd recruitment-ai-dashboard
docker compose up -d --build
```

The container listens on host port **3000**. Live address: https://rec.expresshealth.ie

### Domain (one-time setup on the VM)

1. DNS: point an `A` record for `rec.expresshealth.ie` at the VM's public IP.
2. Reverse proxy: install `deploy/rec.expresshealth.ie.conf` in the host nginx (steps are in the file).
3. HTTPS: `sudo certbot --nginx -d rec.expresshealth.ie`
4. Firewall: open ports 80 and 443. Port 3000 only needs to be reachable from the proxy.

Update after new commits:

```bash
git pull && docker compose up -d --build
```
