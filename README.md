# Personal Portfolio — Vasaguddam Varshitha

A responsive personal portfolio website presenting my academic background, technical skills, full-stack web projects, and contact details.

---

## Live Deployment

- **Live Website URL:** [https://varshitharajkumar29.github.io/personal-portfolio/](https://varshitharajkumar29.github.io/personal-portfolio/)
- **GitHub Repository:** [https://github.com/varshitharajkumar29/personal-portfolio](https://github.com/varshitharajkumar29/personal-portfolio)

---

## Features

- Responsive single-page design for desktop, tablet, and mobile viewports
- Sticky navigation bar with mobile hamburger menu and `Escape` key support
- Active section highlighting while scrolling (`IntersectionObserver`)
- Hero section with monogram avatar and quick call-to-action links
- About, Technical Skills, Education, Projects, and Learning & Project Experience sections
- Validated contact form with inline errors and pre-filled `mailto:` email draft link
- Smooth scrolling and floating scroll-to-top button
- Security response headers configured in `vercel.json`

---

## Technologies Used

- **HTML5** — semantic page markup and accessible form attributes
- **CSS3** — CSS custom properties, Flexbox, CSS Grid, media queries
- **Vanilla JavaScript** — DOM interaction, scroll tracking, form validation, toast notifications
- **Google Fonts** — Inter & Plus Jakarta Sans (with system font fallbacks)

---

## Frontend Details

- `index.html` — main page containing Home, About, Skills, Education, Projects, Experience, and Contact sections
- `css/style.css` — responsive navy, white, and blue theme
- `js/script.js` — mobile menu, active nav state, scroll-to-top, toast notices, and contact form validation
- `assets/` — custom SVG avatar and project preview illustrations
- `vercel.json` — static hosting configuration with clean URLs and security headers

## Backend Details

This project is a static frontend portfolio and does **not** require a backend server. The contact form validates user input in the browser and generates a pre-filled `mailto:` draft to open in the visitor's email client.

## Database Information

No database is required for this static portfolio website.

---

## Environment Variables Required

None.

---

## API Documentation

No backend API endpoints are exposed by this project.

---

## Installation & Local Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/varshitharajkumar29/personal-portfolio.git
   cd personal-portfolio
   ```
2. Open `index.html` directly in any browser, **or** run a local static server:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

---

## Production Deployment (Vercel / Netlify)

1. Push this repository to GitHub.
2. In **Vercel** (or Netlify), import the `personal-portfolio` repository.
3. No build command is required; output directory is the repository root (`.`).
4. Click **Deploy**. `vercel.json` automatically sets security headers and clean URLs.

---

## Screenshots

*(Add screenshots of the deployed desktop and mobile views after deployment.)*

---

## Author

**Vasaguddam Varshitha**  
B.Tech Computer Science and Engineering · Manipal University Jaipur (Class of 2028)  
Email: `varshitharajkumar329@gmail.com` · GitHub: [@varshitharajkumar29](https://github.com/varshitharajkumar29)
