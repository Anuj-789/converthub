<div align="center">

<img src="https://media.tenor.com/Doz_0PR3GQkAAAAj/cat-cats.gif" alt="ConvertHub Logo" width="120" style="border-radius:50%" />

# ConvertHub

**All-in-one converter and calculator toolkit, built with React + Tailwind CSS.**

[🌐 Live Demo](https://converthub.aknuj2378.workers.dev) · [🐞 Report a Bug](../../issues) · [💡 Request a Feature](../../issues)

![React](https://img.shields.io/badge/React-18-5D1C6A?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-5D1C6A?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-5D1C6A?logo=vite&logoColor=white)
![Cloudflare](https://img.shields.io/badge/Hosted_on-Cloudflare-5D1C6A?logo=cloudflare&logoColor=white)

</div>

---

## 📖 About

ConvertHub is a fast, clean and mobile-friendly web app that puts everyday conversions and calculators in one place. No sign-up, no ads. Pick a tool, type a value and get the result instantly.

It is useful for students, developers, travellers and anyone who needs quick unit conversions, date calculations, currency rates or weather in one place.

## ✨ Features

| Category | Converters |
|---|---|
| 📏 Units | Length, Weight, Temperature, Area & Volume, Speed, Storage, Energy & Power |
| 💱 Online data | Currency (daily reference rates), Weather (current, forecast, history) |
| 🕒 Time | Time Zone, Date Difference, Age Calculator |
| 🔢 Others | Roman Numerals |
| 🎓 Academic | CGPA / SGPA ↔ Percentage, Semester SGPA → CGPA (with optional credits) |

**Highlights**

- 🎨 Custom plum theme (`#5D1C6A`)
- 📱 Fully responsive design
- ⚡ Fast: unit conversions run locally in the browser
- 📬 Working contact form
- 🔗 Direct links to every tool, with refresh support

## 🛠️ Tech Stack

- **Frontend:** React, React Router
- **Styling:** Tailwind CSS
- **Build tool:** Vite
- **Currency data:** [Frankfurter API](https://www.frankfurter.app/)
- **Weather data:** [Open-Meteo API](https://open-meteo.com/)
- **Contact form:** [Web3Forms](https://web3forms.com/)
- **Hosting:** Cloudflare Workers (static assets)

## 💻 Run Locally

**Requirement:** [Node.js](https://nodejs.org/) (LTS version) and [Git](https://git-scm.com/).

**1. Clone the repository**

```bash
git clone https://github.com/YOUR-USERNAME/converthub.git
cd converthub
```

**2. Install dependencies**

```bash
npm install
```

**3. Add environment variables**

Create a file named `.env` in the project root (same folder as `package.json`):

```env
VITE_WEB3FORMS_KEY=your_web3forms_access_key
```

Get a free key from [Web3Forms](https://web3forms.com/). It is only needed for the contact form; the converters work without it.

**4. Start the development server**

```bash
npm run dev
```

Open the link shown in the terminal (usually `http://localhost:5173`).

**5. Build for production**

```bash
npm run build
```

The output goes to the `dist` folder. To preview it locally, run `npm run preview`.

## ☁️ Deploy on Cloudflare

```bash
npm run build
npx wrangler deploy
```

`wrangler.jsonc` serves the `dist` folder and enables single-page-app routing, so deep links like `/currency` work on refresh.

## 📂 Project Structure

```text
converthub/
├── public/            # Static assets (logo, etc.)
├── src/
│   ├── components/    # Reusable UI components
│   ├── data/          # Config (links, constants)
│   ├── pages/         # One page per converter
│   └── App.jsx        # Routes
├── wrangler.jsonc     # Cloudflare config
└── package.json
```

## 👨‍💻 Developed By

**Anuj Gupta** · By: 360

- 💼 LinkedIn: [your-linkedin](https://www.linkedin.com/in/YOUR-USERNAME)
- 🐙 GitHub: [YOUR-USERNAME](https://github.com/YOUR-USERNAME)

---

<div align="center">

⭐ If you like this project, please give it a star!

</div>
