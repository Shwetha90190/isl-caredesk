# 🤟 ISL CareDesk

> **Real-time Indian Sign Language (ISL) Assistive & Emergency Communication System**  
> Bridging the gap between the Deaf / Hard-of-Hearing community, caretakers, and emergency responders.

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.1.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

---

## 📌 Overview

**ISL CareDesk** is an accessible, web-based assistive platform engineered to empower Deaf and Hard-of-Hearing individuals during daily communication and critical emergencies.

Using computer vision recognition, bilingual translation (English & Hindi), and instant multi-channel SOS dispatching, ISL CareDesk ensures that vital signals like **"Help"**, **"Doctor"**, **"Accident"**, and **"Pain"** are immediately converted to text, speech, and live caretaker alerts.

---

## ✨ Key Features

### 1. 🎥 Live ISL Gesture Recognition
- **Real-time camera feed** with landmark mesh overlay and confidence metrics.
- Instant translation into **English** and **Hindi (हिन्दी)**.
- Visual feedback with recognition history and emergency auto-trigger capabilities.

### 2. 🚨 One-Touch Emergency SOS Console
- Dedicated emergency dispatch mode with audible siren and visual flashing alerts.
- Auto-captures **GPS geolocation coordinates** with simulated mapping for responders.
- Cancellation countdown timer to prevent accidental panic dispatches.

### 3. 👨‍⚕️ Dedicated Caretaker Command Dashboard
- Dual-role experience (**User** vs **Caretaker**).
- Real-time alert feed with sound alerts and urgency badges (`CRITICAL`, `URGENT`, `NORMAL`).
- Status progression: `Pending` ➔ `Dispatched` ➔ `In Route` ➔ `Resolved`.
- Quick-action message composer and emergency call dialer.

### 4. 🔤 Supported ISL Vocabulary
Includes 8 core emergency and daily assistive signs:

| Sign | Code | Hindi Meaning | Category | Priority |
| :--- | :---: | :--- | :---: | :---: |
| **Help** | `ISL_HLP` | मदद / सहायता | Emergency | 🔴 Critical |
| **Doctor** | `ISL_DOC` | डॉक्टर / चिकित्सक | Emergency | 🔴 Critical |
| **Accident** | `ISL_ACC` | दुर्घटना / हादसा | Emergency | 🔴 Critical |
| **Pain** | `ISL_PAI` | दर्द / तीव्र कष्ट | Emergency | 🔴 Critical |
| **Thief** | `ISL_THF` | चोर / सुरक्षा खतरा | Emergency | 🔴 Critical |
| **Call** | `ISL_CAL` | कॉल / संपर्क करें | Utility | 🟡 Medium |
| **Hot** | `ISL_HOT` | गर्म / आग का खतरा | Utility | 🟡 Medium |
| **Lose** | `ISL_LOS` | गुम / खो जाना | Utility | 🟡 Low |

### 5. ⚙️ Smart Calibration & Accessibility Settings
- Guided 3-step setup wizard (Camera check, gesture test, contact configuration).
- High-contrast visual alerts, dark mode support, and vibration/haptic controls.
- Offline-ready indicators and persistent local storage sync.

---

## 🛠️ Tech Stack

- **Frontend Framework:** [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling & UI:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Routing:** [React Router v6](https://reactrouter.com/)
- **HTTP Client:** [Axios](https://axios-http.com/)

---

## 🚀 Getting Started

### Prerequisites
Make sure you have **Node.js** (v18 or higher) installed.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Shwetha90190/isl-caredesk.git
   cd isl-caredesk
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:5173` to explore the app.

---

## 📂 Project Structure

```text
isl-caredesk/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components (CameraCard, EmergencyModal, Navbar, etc.)
│   ├── data/            # Static datasets & fallback mocks
│   ├── pages/           # Application views:
│   │   ├── Welcome.jsx           # Landing & portal selection
│   │   ├── Login.jsx             # User authentication
│   │   ├── Register.jsx          # New user registration
│   │   ├── UserSetup.jsx         # Calibration & gesture test wizard
│   │   ├── Recognition.jsx       # Live ISL camera recognition view
│   │   ├── Emergency.jsx         # Fullscreen SOS dispatch console
│   │   ├── CaretakerLogin.jsx    # Caretaker portal authentication
│   │   ├── CaretakerDashboard.jsx# Real-time monitoring & alert triage
│   │   ├── Notifications.jsx     # Alert history & notification center
│   │   └── Settings.jsx          # Accessibility & profile preferences
│   ├── services/        # ISL signs definition, auth & mock API utilities
│   ├── App.jsx          # Route definitions & layout wrappers
│   ├── index.css        # Tailwind directives & custom CSS
│   └── main.jsx         # React application entry point
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. The default Vite settings will automatically build and deploy:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

---

## 🤝 Contributing

Contributions are welcome! If you'd like to add more sign language datasets, connect backend machine learning models, or enhance accessibility features:

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'feat: Add AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
