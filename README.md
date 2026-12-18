# Recruitment AI – Calls dashboard

React + Vite build of the XN Portal **Calls** screen from the Recruitment AI Figma file, behind an admin sign-in. The table shows call jobs from the Voice API.

## Run

```bash
npm install
cp .env.example .env.local   # then fill in VOICE_BASE_URL and VOICE_API_KEY
npm run dev
```

Open http://localhost:5173 and sign in with:

- Email: `admin@admin.com`
- Password: `admin@123`

The session lasts until the browser tab is closed (sessionStorage).

> The credentials are checked in the browser, so this login is for demos only. Move it to a server before real use.

## Voice API

The browser never sees the API key. It calls `/voice-api/...` on this site, and a proxy adds the `X-API-Key` header and forwards the request to `$VOICE_BASE_URL/api/v1/voice`.

Both settings live in the env file:

| Variable | Example |
|---|---|
| `VOICE_BASE_URL` | `https://rec-api.expresshealth.ie/voice` (no trailing slash) |
| `VOICE_API_KEY` | the admin API key |

Where they're read:

- **Locally:** the Vite dev server (`vite.config.js`), from `.env.local`
- **In Docker:** nginx in the container (`nginx.conf.template`, `voice-api-proxy.conf.template`), from `.env`

Only these routes are passed through:

| Browser | Voice API |
|---|---|
| `POST /voice-api/calls` | `POST /calls` – list call jobs (filters: `status`, `agent_id`, `limit`, `cursor`) |
| `GET /voice-api/calls/options` | `GET /calls/options` – status and agent lists for the filters |

## Structure

- `src/pages/LoginPage.jsx` – admin sign-in
- `src/pages/CallsPage.jsx` – the Calls screen (filters, cursor paging, loading and errors)
- `src/api/voice.js` – Voice API client; `src/api/format.js` – labels, status colours, dates
- `src/components/` – Navbar, Sidebar, Tabs, Toolbar, CandidateTable, Pagination, Logo
- `src/assets/icons/` – SVGs exported from Figma
- `src/styles/global.css` – styles and design tokens

## Deploy with Docker

```bash
git clone https://github.com/xhangelo/recruitment-ai-dashboard.git
cd recruitment-ai-dashboard
cp .env.example .env          # then fill in VOICE_BASE_URL and VOICE_API_KEY
chmod 600 .env
docker compose up -d --build
```

`docker compose` refuses to start if `VOICE_BASE_URL` or `VOICE_API_KEY` is missing from `.env`. Never commit `.env`.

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
