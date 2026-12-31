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

It is useful for students, developers, travellers and anyone who needs quick unit conversions, date calculations, live currency rates or weather in one place.

## ✨ Features

| Category | Converters |
|---|---|
| 📏 Units | Length, Weight, Temperature, Area & Volume, Speed, Storage, Energy & Power |
| 💱 Live data | Currency (daily reference rates), Weather (current, forecast, history) |
| 🕒 Time | Time Zone, Date Difference, Age Calculator |
| 🔢 Others | Roman Numerals |
| 🎓 Academic | CGPA / SGPA ↔ Percentage, Semester SGPA → CGPA (with optional credits) |

Other highlights:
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

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/YOUR-USERNAME/converthub.git
cd converthub
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Create a `.env` file in the project root:
```env
VITE_WEB3FORMS_KEY=your_web3forms_access_key
```

### 4. Run locally
```bash
npm run dev
```

### 5. Build for production
```bash
npm run build
```

## ☁️ Deployment (Cloudflare)

```bash
npm run build
npx wrangler deploy
```

`wrangler.jsonc` serves the `dist` folder and enables single-page-app routing, so deep links like `/currency` work on refresh.

## 📂 Project Structure
