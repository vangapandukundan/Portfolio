# Vangapandu Kundan — Portfolio Project Documentation

A comprehensive technical guide to the **Vangapandu Kundan Data Science & ML Developer Portfolio**, covering its architecture, pages, interactive features, and all tools, technologies, and browser APIs used.

---

## 1. Project Overview

This repository hosts the personal portfolio website for **Vangapandu Kundan** (4th-year B.Tech Computer Data Science student at GITAM Deemed University, Hyderabad). It showcases his Machine Learning / AI projects, data science pipeline skills, internships, certifications, education, and contact channels, enhanced with an interactive **Kundan AI** robot assistant featuring autonomous animations and voice-to-voice commanding.

The workspace contains:
1. **Primary Static Web Portfolio (Root Directory):** Built with semantic HTML5, modern CSS3, and modular Vanilla JavaScript (zero build step required).
2. **Secondary React Migration (`react-portfolio/`):** A Vite + React 19 single-page application version in progress.

---

## 2. Directory & File Structure

```text
portfolio/
├── index.html                  # Main landing page (Hero, Tools Marquee, Projects, Certifications, Skills Pipeline, About, Contact, Kundan AI)
├── about.html                  # Dedicated About page (bio, facts grid, skill bars, competencies, education)
├── projects.html               # Dedicated Projects page with category filtering
├── certificates.html           # Dedicated Certifications & Internship Credentials page
├── education.html              # Dedicated Education page with 3D flip cards
├── contact.html                # Dedicated Contact page with Formspree integration
├── resume.html                 # Standalone Education & Resume download snippet
├── base.html                   # Base template layout
├── 404.html                    # Custom 404 Not Found page
├── css/
│   └── style.css               # Master stylesheet (design tokens, glassmorphism, animations, robot & voice UI, responsive rules)
├── js/
│   └── script.js               # All interactive logic (cursor, nav, typewriter, pipeline, theme switcher, Kundan AI, voice, particles, preloader)
├── img/                        # Profile photos (kundan.jpg, kundan_2.jpeg, kundan_3.jpeg)
├── files/
│   └── Vangapandu_Kundan_Resume.pdf
├── certificates/               # Local PDF certificates (Intrainz, Elevate Labs, Deloitte Forage)
└── react-portfolio/            # Vite + React 19 port of the portfolio
    ├── package.json
    ├── public/
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── components/         # CustomCursor, Footer, Navbar, Preloader
        └── pages/              # Home, About, Projects, Certificates, Education, Contact
```

---

## 3. Tools, Technologies & APIs Used

### A. Core Frontend Stack (Primary Portfolio)
| Technology | Purpose & Usage |
| :--- | :--- |
| **HTML5** | Semantic page structure (`<header>`, `<main>`, `<section>`, `<footer>`), SEO & Open Graph (`og:*`) meta tags, inline SVG favicon (`VK`). |
| **CSS3** | Design token system via CSS Custom Properties (`--bg`, `--accent`, `--border`, `--ease-spring`), CSS Grid & Flexbox layouts, glassmorphism (`backdrop-filter: blur()`), 3D card flips (`transform-style: preserve-3d`), keyframe animations, and responsive media queries. |
| **Vanilla JavaScript (ES6+)** | Strict-mode (`'use strict'`) IIFE modules handling DOM manipulation, state management, collision detection, animations, and event handling with zero external JS framework dependencies. |

### B. Native Browser & Web APIs
| Browser API | Where It's Used |
| :--- | :--- |
| **Web Speech API — `SpeechRecognition` / `webkitSpeechRecognition`** | Powers **voice-to-voice commanding** in Kundan AI, capturing live interim transcripts and final spoken commands. |
| **Web Speech API — `speechSynthesis`** | Speaks Kundan AI responses aloud (with HTML/emoji sanitization and automatic English voice selection) while animating the robot's mouth. |
| **Web Audio API (`AudioContext`)** | Generates subtle synthesized sine-wave notification beeps when sending (`880 Hz`) and receiving (`660 Hz`) chat messages. |
| **HTML5 Canvas API** | 1. Full-screen interactive **Particle Network** background with mouse repulsion and dynamic accent-colored connecting lines.<br>2. Animated **Sparkline Graphs** inside the Data Prep and ML skill cards on hover. |
| **`IntersectionObserver` API** | Triggers scroll-reveal animations (`.reveal`), active navbar link highlighting, animated stat counters, and skill-bar fill animations. |
| **`localStorage` API** | Persists the user's selected accent color theme (`kundan-accent-theme`) across page reloads and subpages. |
| **`Element.getBoundingClientRect()`** | Powers real-time **obstacle & collision detection** so Kundan AI avoids overlapping cards, forms, and text/headings. |

### C. External Libraries, Fonts & Services
| Resource | Purpose |
| :--- | :--- |
| **Google Fonts (`Inter`, `DM Serif Display`)** | Primary sans-serif UI typography and editorial serif headings. |
| **Font Awesome `6.4.0` (CDN)** | Vector icons across navigation, project badges, skill cards, social links, and AI controls. |
| **Formspree (`https://formspree.io/f/xblbelbd`)** | Serverless form backend handling submissions from the Contact form. |
| **Vercel / Streamlit / GitHub Pages** | Hosting targets for live project demos linked from the portfolio. |

### D. Secondary React Stack (`react-portfolio/`)
| Package | Version | Purpose |
| :--- | :--- | :--- |
| **React & React DOM** | `^19.2.8` | Component-based UI rendering. |
| **React Router DOM** | `^7.18.3` | Client-side routing across portfolio pages. |
| **Vite** | `^8.2.2` | Fast development server and production bundler. |
| **`@vitejs/plugin-react`** | `^6.1.0` | React Fast Refresh and JSX transform. |
| **`oxlint`** | `^1.79.0` | Fast JavaScript/JSX linter. |

---

## 4. Detailed Feature Breakdown

### 1. Preloader & Custom Cursor
* **Preloader (`initPreloader`):** Displays a `00%`–`100%` progress sequence with rotating ML-themed status messages (*"Importing intelligence..."*, *"Preparing datasets..."*, *"Fine-tuning models..."*) before fading out.
* **Custom Cursor (`initCursor`):** Dual-layer cursor (`#cursor` outer ring with `0.85` lerp follow + `#cursor-dot` instant dot) that expands on interactive elements and automatically disables itself on touchscreens (`ontouchstart` / `maxTouchPoints`).

### 2. Dynamic Theme Accent Switcher (`initThemeSwitcher`)
* Supports 5 selectable accent palettes in the navbar palette menu:
  * **Royal Gold** (`#C9A84C` — default)
  * **Electric Indigo** (`#6366F1`)
  * **Cyber Pink** (`#EC4899`)
  * **Neon Emerald** (`#10B981`)
  * **Sky Blue** (`#3B82F6`)
* Updates `--accent`, `--accent-dim`, and `--accent-glow` CSS variables in real time, which automatically recolors the UI, particle canvas, robot eyes/antenna, and SVG signature.

### 3. Interactive Data Science Pipeline (`initPipelineSkills`)
* Replaces static skill lists on `index.html` with a 4-stage interactive workflow:
  1. **01 · Data Prep & Analysis:** Python, Pandas, NumPy, SQL / Databases
  2. **02 · Machine Learning & AI:** Scikit-learn, XGBoost, TensorFlow, PyTorch
  3. **03 · APIs & Backends:** FastAPI, Flask, Git & GitHub
  4. **04 · Dashboards & UIs:** React.js, Streamlit, Tailwind CSS, Figma
* Clicking a stage moves the glowing track indicator and renders stage-specific skill cards with hover-activated Canvas sparklines.

### 4. Projects Showcase & Filtering (`initFilter`)
* Filter tabs (`All`, `ML / AI`, `Web Tools`) dynamically filter the featured project and 6-card grid:
  * **DevPulse** *(Featured, 2026)* — AI Developer Advocacy & Burnout Agent (React.js, FastAPI, Python, Google Calendar API, AI Agents, TailwindCSS)
  * **Green Quantum Data Center** *(2025)* — Energy & emissions optimization (Python, Pandas, Scikit-learn)
  * **Emotional Feedback Tracker** *(2025)* — Sentiment analysis dashboard (Python, TensorFlow, Flask)
  * **Campus Auth** *(2025)* — Biometric/WebAuthn authentication (React, Node.js, WebAuthn)
  * **AI Code Reviewer** *(2025)* — Automated Flake8 + AI code review (Python, Streamlit, Flake8)
  * **Threat Detection AI** *(2024)* — Cybersecurity log classification pipeline (Python, Scikit-learn, Pandas, Streamlit)
  * **Browser Image Resizer** *(2024)* — Client-side HTML5 Canvas image resizer (HTML5 Canvas, JavaScript)

### 5. Kundan AI — Autonomous Robot & Voice-to-Voice Assistant (`initAiAssistant`)
* **Cross-Page Presence:** Present in `index.html` and dynamically injected by `js/script.js` onto all subpages (`about.html`, `projects.html`, `certificates.html`, `education.html`, `contact.html`, `404.html`).
* **Twin Rocket Boosters & Click-to-Fly:**
  * Clicking any open area on the screen ignites the robot's `.robot-boosters` flames and flies it upwards, downwards, or across the screen with comedic speech bubbles (*"To the moon! 🌕"*, *"Coming in hot! 🔥"*).
* **Collision Avoidance & Scroll Dodging:**
  * `OBSTACLE_SELECTOR` + `findNearestSafeSpot()` checks bounding boxes of cards, forms (`Send a Message`, `Let's work together`), skill panes, navbars, and headings/paragraphs so the robot parks beside boxes instead of covering them or text.
  * Automatically dodges out of the way if scrolling moves a box underneath it.
* **Comedy Idle Activities:**
  * Randomly performs animations when idle: Booster Misfire (`activity-misfire`), 360° Spin (`activity-spin`), System Sneeze (`activity-glitch`), Hero Flex (`activity-flex`), Disco Dance (`activity-dancing`), Jumping (`activity-jumping`), Bug Scanning (`activity-scanning`), and GPU Nap (`activity-napping`).
* **Voice-to-Voice Commanding:**
  * Tap the microphone button (`#ai-mic-btn`) to issue spoken questions or commands, with a live equalizer bar (`#ai-voice-bar`), spoken TTS replies (`#ai-tts-btn`), and hands-free follow-up listening.
  * **Supported Action Commands:**
    * *Section Navigation:* `"Go to projects"`, `"Go to skills"`, `"Go to certifications"`, `"Go to about"`, `"Go to contact"`, `"Go home"`
    * *Page Navigation:* `"Open projects page"`, `"Open education page"`, `"Open certificates page"`, `"Open about page"`, `"Open contact page"`
    * *Theme Switching:* `"Change theme to gold / purple / pink / green / blue"`
    * *Utilities:* `"Download resume"`, `"Stop listening"`, `"Close chat"`

---

## 5. How to Run Locally

### Static Portfolio (Root)
No build step is required. Open `index.html` directly in a modern browser (Chrome or Edge recommended for Web Speech API voice commands), or serve it locally:

```powershell
# Using Python
python -m http.server 8000
# Then open http://localhost:8000
```

> **Note:** Browser microphone access (`SpeechRecognition`) requires `http://localhost` or `https://` in most browsers.

### React Portfolio (`react-portfolio/`)
```powershell
cd react-portfolio
npm install
npm run dev
```
