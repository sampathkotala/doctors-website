# Doctor Portfolio & Appointment Website

A modern, responsive doctor portfolio website built with **React.js** and **Tailwind CSS**. Patients can learn about the doctor and book appointments by calling directly.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Update Doctor Info & Phone Number

Edit **`src/data/doctorInfo.js`** — all doctor details, clinic info, services, and the phone number are centralized in this file:

```js
export const PHONE_NUMBER = '+919876543210';  // Used in tel: links
export const PHONE_DISPLAY = '+91 98765 43210'; // Displayed on site
```

Replace the doctor photo URL in `doctorInfo.photo`, or add your own image to `src/assets/` and update the path.

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── EducationTimeline.jsx
│   ├── Experience.jsx
│   ├── Services.jsx
│   ├── WhyChoose.jsx
│   ├── ClinicInfo.jsx
│   ├── Testimonials.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   └── Icon.jsx
├── pages/
│   └── Home.jsx
├── data/
│   └── doctorInfo.js
├── assets/
├── App.jsx
├── main.jsx
└── index.css
```

## Build for Production

```bash
npm run build
npm run preview
```

## Tech Stack

- React 18
- Vite
- Tailwind CSS 3
