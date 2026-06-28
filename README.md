<div align="center">

# ✦ SYNTH.VOID

**Cinematic soundscapes forged in the digital void.**
*Where retro-futurism meets the infinite.*

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-0.172-white?style=for-the-badge&logo=three.js&logoColor=black)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://greensock.com/gsap/)
[![Security](https://img.shields.io/badge/Security-0%20Vulnerabilities-00f5d4?style=for-the-badge&logo=shield&logoColor=black)](#-security)

<br/>

> *"A masterclass in retro-futuristic sound design. SYNTH.VOID pushes the boundaries of what synthwave can be."*
> — **Pitchfork**

</div>

---

## ✨ Features

### 🎆 Immersive 3D Hero
- **WebGL-powered scene** built with `@react-three/fiber` and `@react-three/drei`
- Procedurally animated **floating grid bars** with pink/cyan/purple neon colors
- **Distorted floating orb** using `MeshDistortMaterial` that pulses and rotates
- **Infinite scrolling grid floor** creating the signature synthwave runway effect
- **2,000-star starfield** with saturation and fade rendered via `<Stars>`
- Dynamic **fog depth** for cinematic atmosphere

### 🎵 Real-Time Audio Visualizer
- Built on the **Web Audio API** with a custom `useAudioAnalyzer` hook
- **FFT analysis** (2048-point, 0.85 smoothing) for precise frequency response
- **Mirrored frequency bars** — neon pink on top, neon cyan reflected below
- Animated **scanline overlay** sweeping across the canvas in real time
- **Idle waveform animation** when no audio is loaded (sine wave glow)
- Playback controls: play/pause, volume slider, and a real-time **progress bar**

### 🎧 Discography Section
- **Horizontal scroll** driven entirely by GSAP `ScrollTrigger` — scroll vertically, travel horizontally
- Cards for 6 releases: Albums, EPs, and Singles with per-release neon color theming
- Hover reveals a **play button overlay** and glowing inner border
- Staggered **entrance animations** per card as they enter the viewport

### 📊 Press Kit & Stats
- **Animated counters** that count up when scrolled into view: 2.5M+ streams, 85 countries, 12 awards
- Press quotes from **Pitchfork**, **Resident Advisor**, and **Mixmag**
- Decorative **neon grid** background pattern

### 📬 Booking Form
- Fields: Name, Email, Event Type (dropdown), Date, Venue, Message
- Smooth **GSAP slide-up** animation on scroll entry
- Simulated async submit with loading state and a **"MESSAGE TRANSMITTED"** success screen

### 🌈 Design System
- **Color palette**: `#ff006e` (neon pink) · `#00f5d4` (neon cyan) · `#8338ec` (void purple)
- **Typography**: Orbitron (display/headers) + Inter (body) from Google Fonts
- **CRT scanline overlay** for authentic retro-screen aesthetics
- Custom **neon pink scrollbar** with rounded thumb
- Full **dark mode** as the primary experience (`#050508` base)

---

## 🗂 Project Structure

```
SYNTH.VOID/
├── index.html                    # Entry — Google Fonts, CRT base styles
├── vite.config.js                # Vite + React + Tailwind v4 plugin
├── tailwind.config.js            # Custom void/neon color tokens
├── vercel.json                   # SPA rewrite rules for Vercel
├── package.json
│
├── public/
│   └── SoundHelix-Song-1.mp3    # Demo track for the audio visualizer
│
└── src/
    ├── main.jsx                  # React DOM root
    ├── App.jsx                   # Root layout — GSAP ScrollTrigger bootstrap
    ├── index.css                 # Global styles
    │
    ├── hooks/
    │   └── useAudioAnalyzer.js  # Web Audio API hook (FFT, frequency, context lifecycle)
    │
    └── components/
        ├── Scene3D.jsx           # Three.js canvas (grid, orb, stars, fog)
        ├── Hero.jsx              # Full-screen landing with GSAP entrance
        ├── WaveformVisualizer.jsx# Canvas-based real-time audio visualizer
        ├── Discography.jsx       # Horizontal scroll driven by ScrollTrigger pin
        ├── PressKit.jsx          # Animated stats + critical press quotes
        ├── BookingForm.jsx       # Booking / contact form
        ├── AnimatedCounter.jsx   # IntersectionObserver-driven count-up numbers
        ├── Navbar.jsx            # Fixed header with neon links
        └── Footer.jsx            # Footer with social links
```

---

## 🛠 Tech Stack

| Layer | Technology | Version |
|---|---|---|
| **UI Framework** | React | 19.x |
| **Build Tool** | Vite | 6.x |
| **3D Rendering** | Three.js + React Three Fiber | 0.172 / 9.x |
| **3D Helpers** | @react-three/drei | 10.x |
| **Animation** | GSAP + ScrollTrigger | 3.12.x |
| **Styling** | Tailwind CSS | v4.x |
| **Icons** | Lucide React | 0.469.x |
| **Audio** | Web Audio API (native browser) | — |

---

## 🔒 Security

```
npm audit — 0 vulnerabilities across 213 dependencies (67 prod + 146 dev)
```

| Severity | Count |
|---|---|
| 🔴 Critical | 0 |
| 🟠 High | 0 |
| 🟡 Moderate | 0 |
| 🔵 Low | 0 |
| ℹ️ Info | 0 |

**Additional notes:**
- `crossOrigin="anonymous"` on `<audio>` to safely use with the Web Audio API without CORS errors
- No user data stored or transmitted — the booking form is client-side only (simulated)
- No hardcoded API keys, secrets, or environment variables committed to source
- `node_modules/`, `dist/`, and `.env*` are excluded via `.gitignore`
- All dependencies locked via `package-lock.json`

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

```bash
# Clone the repository
git clone https://github.com/void032/SYNTH.VOID.git
cd SYNTH.VOID

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local dev server with HMR |
| `npm run build` | Build optimized production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |

---

## 📦 Deployment

### Vercel (Recommended)

The project includes a `vercel.json` for SPA routing:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }
```

1. Push to GitHub ✅
2. Import the repository at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Vite — deploy immediately 🚀

### Other Static Hosts

```bash
npm run build
# Upload the dist/ folder to Netlify, GitHub Pages, Cloudflare Pages, etc.
```

---

## 🎨 Customization

### Neon Color Tokens (tailwind.config.js)

```js
'neon-pink':  '#ff006e',
'neon-cyan':  '#00f5d4',
'void-950':   '#050508',
'void-900':   '#0a0a12',
'void-800':   '#12121e',
```

### Swapping the Demo Track

Replace `public/SoundHelix-Song-1.mp3` with your audio file and update:

```js
// src/components/WaveformVisualizer.jsx
const DEMO_TRACK_URL = '/your-track.mp3';
```

### Updating Discography

Edit the `albums` array in `src/components/Discography.jsx`:

```js
{
  title: 'YOUR ALBUM',
  year: '2025',
  type: 'Album',        // Album | EP | Single
  tracks: 10,
  duration: '42:00',
  color: '#ff006e',     // Accent color for this release
  description: 'Your description here.',
}
```

---

## 🧠 Architecture Notes

- **Audio context** is initialized lazily on first user interaction (required by browser autoplay policies)
- **ScrollTrigger instances** are killed in `useEffect` cleanup to prevent memory leaks on unmount
- **`requestAnimationFrame`** loop is cancelled on canvas component unmount
- **3D scene** uses `alpha: true` WebGL context to composite transparently over CSS background
- `ScrollTrigger.refresh()` is called on `window resize` to recalculate pinned horizontal scroll lengths

---

## 📄 License

MIT License — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**SYNTH.VOID** — *Forged in the digital void.*

`#ff006e` · `#00f5d4` · `#8338ec`

</div>
