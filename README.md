# Corebyte Solutions — Website

Enterprise-grade website for **Corebyte Solutions**, Ludhiana, India.  
Built as a pure HTML/CSS/JS static site — zero build step required.

---

## 🚀 Deployment

### GitHub Pages
1. Push this repository to GitHub
2. Go to **Settings → Pages → Source → Deploy from branch → `main` / `root`**
3. Your site will be live at `https://<your-username>.github.io/<repo-name>/`

### Vercel (Recommended)
1. Import this repository on [vercel.com](https://vercel.com)
2. Framework preset: **Other** (static HTML)
3. No build command needed — output directory is `/` (root)
4. Click **Deploy** ✅

---

## ✉️ EmailJS Setup (Contact Form)

1. Create a free account at [emailjs.com](https://www.emailjs.com/)
2. Add an **Email Service** (Gmail, Outlook, etc.) → note the **Service ID**
3. Create an **Email Template** → note the **Template ID**
   - Template variables used: `{{from_name}}`, `{{from_email}}`, `{{company}}`, `{{phone}}`, `{{service}}`, `{{message}}`
4. Go to **Account → Public Key** → copy it
5. Open `js/main.js` and replace:

```js
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';    // ← paste here
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';    // ← paste here
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';   // ← paste here
```

---

## 📱 WhatsApp Button

Open `js/main.js` and update:

```js
const WHATSAPP_NUMBER = '919876543210';  // format: countrycode + number, no spaces
```

Also update the `href` directly in `index.html` on the `.whatsapp-fab` element.

---

## 📞 Update Contact Details

In `index.html`, search for and replace:
- `info@corebytesolutions.com` — your actual email
- `+91 98765 43210` — your actual phone
- `Ludhiana, Punjab – 141001, India` — your full address
- `GST: XXXXXXXXXXXXXX` — your GST number
- `CIN: UXXXXXXXXXXXXXXX` — your CIN (if applicable)

---

## 🎨 Customization

| File | Purpose |
|------|---------|
| `index.html` | All page content & structure |
| `css/style.css` | All styles & design tokens |
| `js/main.js` | EmailJS, animations, interactions |

### Change Brand Color
In `css/style.css`, update `--c-accent`:
```css
:root {
  --c-accent: #3b82f6; /* Change to your brand color */
}
```

---

## 📁 File Structure

```
corebyte/
├── index.html          ← Main website
├── css/
│   └── style.css       ← All styles
├── js/
│   └── main.js         ← All JavaScript
├── README.md           ← This file
└── vercel.json         ← Vercel config (optional)
```

---

## ✅ Features

- Responsive across all devices
- Dark luxury design with animated hero
- Smooth scroll-reveal animations
- Custom cursor (desktop)
- Animated stat counters
- Card tilt effects
- EmailJS contact form with validation
- WhatsApp floating button
- Back-to-top button
- Mobile hamburger navigation
- SEO meta tags
- Zero dependencies — pure HTML/CSS/JS

---

*Built by Corebyte Solutions — Ludhiana, Punjab, India*
