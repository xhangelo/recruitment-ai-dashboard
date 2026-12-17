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
