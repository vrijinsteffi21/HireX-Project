# HireX — Smart Recruitment System

A clean, modern recruitment management system to handle internship applications end-to-end.

---

## Project Structure

```
hirex/
├── public/               ← All frontend files (served as static)
│   ├── index.html        ← Home page
│   ├── about.html        ← About page
│   ├── contact.html      ← Contact page
│   ├── apply.html        ← Internship application form
│   ├── login.html        ← Admin login
│   ├── admin.html        ← Admin panel (protected)
│   ├── style.css         ← Global stylesheet
│   ├── apply.js          ← Application form logic
│   ├── login.js          ← Login logic
│   ├── admin.js          ← Admin panel logic
│   └── contact.js        ← Contact form logic
├── server.js             ← Express backend (REST API)
├── data.json             ← Application data store (auto-created)
├── package.json
├── .gitignore
└── README.md
```

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run the server
```bash
npm start
```

### 3. Open in browser
```
http://localhost:3000
```

---

## Admin Access

- **URL:** `http://localhost:3000/login.html`
- **Username:** `admin`
- **Password:** `1234`

> Change the credentials in `public/login.js` before deploying to production.

---

## Features

| Feature | Description |
|---|---|
| Apply Form | Candidates submit name, college, role, salary, phone, email |
| Admin Login | Protected admin panel with session via localStorage |
| Status Pipeline | Applied → HR Screening → Technical Round → Selected |
| Reject | One-click reject with disabled state after rejection |
| Filter Bar | Filter applications by stage |
| Stats Dashboard | Live count of applications per stage |

---

## Tech Stack

- **Frontend:** HTML, CSS, Vanilla JavaScript
- **Backend:** Node.js + Express
- **Storage:** `data.json` (file-based) + `localStorage` (client-side)
- **Fonts:** Syne + DM Sans (Google Fonts)

---

## Deployment

You can deploy this to any Node.js host (Railway, Render, Fly.io, etc.):

1. Push to GitHub
2. Connect repo to your hosting platform
3. Set start command to `npm start`
4. Done!

For static-only hosting (GitHub Pages, Netlify), just upload the `public/` folder — the app works fully with `localStorage` alone.
