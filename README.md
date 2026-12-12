# AdvocateDesk — Mobile Starter Project

This starter kit packages the **AdvocateDesk** mobile web app with all 5 bottom navigation modules:
1. `ecourt` — Case Status (9 search options), Cause List, Calendar, and My Cases (CNR entry, Refresh next hearing dates, and WhatsApp client updates)
2. `All draft` — CPC Rules/Sections + custom facts builder with optional supporting affidavit
3. `E-filing` — Step-by-step guide and links to eCourts e-Filing and e-Stamp portals
4. `citations of Apex court` — Supreme Court and High Court citations with copy & insert into draft
5. `SRO Value` — Sub-Registrar property value assessment calculator (Guidance Value vs. Agreed Consideration)

## How to Run from Your Phone

### Way A: GitHub + Vercel (Easiest on Mobile Browser)
1. Upload `package.json`, `index.html`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `src/main.jsx`, `src/index.css`, and `src/App.jsx` to a new GitHub repository.
2. Connect that repository on **vercel.com** and deploy.
3. Open your Vercel URL on your phone browser and tap **Add to Home Screen**.

### Way B: Termux on Android
```bash
pkg update && pkg upgrade -y
pkg install nodejs -y
npm install
npm run dev -- --host
```
