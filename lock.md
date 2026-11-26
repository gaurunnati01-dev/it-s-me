# Project Lockfile & Architecture Specification (`lock.md`)

## 1. Project Overview & Ownership
- **Developer Name**: Unnati Gaur
- **Contact Email**: `gaurunnati01@gmail.com`
- **LinkedIn Profile**: [https://www.linkedin.com/in/unnatigaur01-developer](https://www.linkedin.com/in/unnatigaur01-developer)
- **GitHub Profile**: [https://github.com/gaurunnati01-dev](https://github.com/gaurunnati01-dev)
- **Repository / Application**: 3D Interactive Developer Portfolio

---

## 2. Technology Stack & Installed Libraries

### Core Frameworks & Runtime
- **React 19**: Modern UI component architecture, hooks (`useState`, `useMemo`, `useRef`, `useEffect`).
- **Vite 6**: Next-generation frontend bundler providing near-instant hot module replacement (HMR) and optimized Rollup-based production builds.

### 3D Graphics & Canvas
- **Three.js (`three` & `@types/three`)**: 3D engine for web browsers.
- **React Three Fiber (`@react-three/fiber`)**: Declarative Three.js wrapper inside React components.
- **Drei (`@react-three/drei`)**: Production helpers including `<Float>`, camera rigs, and 3D loader utilities.
- **Maath**: Fast 3D math & dampening algorithms for fluid camera parallax interactions.
- **Cobe**: High-performance interactive WebGL globe rendering.

### Animation & Interactive Libraries
- **Motion / React (`motion` / Framer Motion v12)**:
  - Spring-physics transformations (`useSpring`, `useMotionValue`).
  - Scroll-linked choreography (`useScroll`, `useTransform`).
  - Layout morphs and modal transitions (`AnimatePresence`, `layout`).
- **GSAP (`@gsap/react`)**: High-performance timeline and scroll-based motion.
- **Canvas-Confetti (`canvas-confetti`)**: Dynamic celebration particle bursts on user interactions and modal activations.
- **Lucide React (`lucide-react`)**: Clean, consistent SVG icon system across project controls, filters, cards, and modals.

### Styling & Design System
- **Tailwind CSS v4 (`@tailwindcss/vite`, `tailwindcss`)**: Utility-first atomic styling with modern CSS variables:
  - Color palettes: `aqua`, `royal`, `midnight`, `navy`, `indigo`, `sand`, `coral`, `mint`.
  - Custom keyframe animations: `orbit`, `marquee`, `marquee-vertical`.
- **Tailwind Merge (`tailwind-merge`)**: Conflict-free utility class merging.

### Communication & Forms
- **EmailJS (`@emailjs/browser`)**: Direct client-to-inbox form submission pipeline configured with personalized recipient details (`gaurunnati01@gmail.com`).

---

## 3. Comprehensive Record of Code Changes

### A. Global Identity & Metadata
1. **`index.html`**:
   - Replaced default title `"Vite + React"` with `"Unnati Gaur | Full-Stack & Creative Developer"`.
   - Set up standard viewport and modern meta descriptions.

2. **`src/sections/Navbar.jsx`**:
   - Brand name updated to `"Unnati Gaur"`.
   - Added active direct links to LinkedIn (`https://www.linkedin.com/in/unnatigaur01-developer`) and GitHub (`https://github.com/gaurunnati01-dev`).
   - Fixed mobile toggle icon paths to absolute `/assets/close.svg` and `/assets/menu.svg`.

3. **`src/sections/Footer.jsx`**:
   - Updated copyright notice to `"© 2025-2026 Unnati Gaur. All rights reserved."`.
   - Enhanced social media buttons with hover glassmorphism, scale transitions, and accessible title attributes.

4. **`src/sections/About.jsx`**:
   - Cleaned up grid overlap issues.
   - Fixed image overflow and scale so assets don't obscure text.
   - Fixed location info to India (IST) instead of mock placeholder.

5. **`src/components/CopyEmailButton.jsx`**:
   - Fixed icon paths to `/assets/copy-done.svg` and `/assets/copy.svg`.
   - Verified clipboard copy to `gaurunnati01@gmail.com`.

6. **`src/sections/Contact.jsx`**:
   - Verified EmailJS destination target (`to_name: "Unnati Gaur"`, `to_email: "gaurunnati01@gmail.com"`).

---

### B. Layout Cleanliness & Disturbance Fixes
1. **Hero Canvas Interception**:
   - Added `pointer-events-none` to the full-screen 3D Canvas and parallax background wrapper. This ensures scrolling, clicking links, and interacting with buttons is never blocked by transparent 3D canvas overlays.
2. **Hero Viewport Width (`100vw` Overflows)**:
   - Changed canvas container sizing from hardcoded `100vw` to responsive `100%`, eliminating unwanted horizontal scrollbars on Windows browsers.
3. **Typo Fixes in Responsive Classes**:
   - Fixed `flex- flex-col` in `HeroText.jsx` to clean `flex flex-col`.
   - Fixed `text-neutral300` class typo to `text-neutral-300`.
4. **Bento Grid Layout Cleanup (`About.jsx`)**:
   - Resolved overlapping layout issues where cards collided with text in Grid 1, 3, and 5.
   - Added responsive min-heights (`min-h-[18rem]`) rather than fixed clamped heights to prevent overflowing content on small/medium laptop displays.
   - Fixed logo paths in Frameworks and About cards to absolute `/assets/...` paths.
   - Guarded array mutation in `Frameworks.jsx` using `skills.slice().reverse()` so icon orbits don't randomly flip on re-renders.

---

### C. Projects Section Redesign & Interactive Animations (`src/sections/Projects.jsx`)
1. **Interactive Dual-View Modes**:
   - **Grid View**: Responsive 3-column card layout with hover elevation (`y: -8px`), border glow transitions, and image zoom animations (`scale: 1.05`).
   - **Interactive List View**: Sleek numbered row layout with hover accents and instant action buttons.
2. **Category Filter Tabs**:
   - Live filtering buttons (`All`, `Creative Frontend`, `Web & Gaming UI`, `Motion & Animation`, etc.) with animated scale and active-state pill indicators.
3. **Real-Time Project Search**:
   - Instant search bar filtering by project title, description, or technology tags.
4. **Dynamic Canvas Confetti**:
   - Micro-interaction particle explosions triggered when opening project details or clicking explore triggers.
5. **Lucide Icon Integration**:
   - Added icons (`Sparkles`, `ExternalLink`, `Layers`, `LayoutGrid`, `List`, `Eye`, `CheckCircle2`, `ChevronRight`).

---

### D. Modal Details Enhancement (`src/components/ProjectDetails.jsx`)
1. **Smooth Spring Transitions**:
   - Modal entrance with `AnimatePresence`, scaling from `0.9` to `1` with backdrop blur.
2. **Structured Content Layout**:
   - Project banner with dark vignette gradient overlay.
   - Distinct sections for **Key Architecture & Highlights** with checkmark bullet points.
   - Interactive badge rack of tech stack logos and labels.
   - Direct button to explore the source code / repository.

---

---

### E. Social Links Update (`src/constants/index.js`)
1. **Instagram** link updated to: `https://www.instagram.com/decodedbyunnati/`
2. Social order updated: LinkedIn → GitHub → Instagram → Email

---

### F. Experience / Timeline Overhaul (`src/constants/index.js` + `src/components/Timeline.jsx`)
1. **Entry 1 (2022–2026)**: B.Tech CS — polished academic journey.
2. **Entry 2 (2023–2025)**: `"Learning Tech Skills — Self-Directed Development"` — comprehensive self-learning journey covering HTML, CSS, JavaScript, React, Node.js, MongoDB, Git, GSAP, Locomotive Scroll, Three.js.
3. **Entry 3 (2025–2026)**: `"Full-Stack Developer Intern — MOUTUPS"` — internship entry with professional LinkedIn-style bullet points covering agile, production deployment, auth systems, CI/CD, component libraries.
4. **Timeline Component fully redesigned for all screen sizes**:
   - Phone: left spine dot, stacked date badge + title above bullets.
   - Tablet / Small Laptop: hybrid layout with improved padding and readable font sizes.
   - Large Desktop: sticky left panel with date badge, title + company; content on right.
   - Hover bullet effect: neutral-400 → neutral-200 colour transition.
   - Scroll-animated purple progress line retained.

---

### G. Contact Section Redesign (`src/sections/Contact.jsx`)
1. **Fully responsive** layout (phone → 4K) with centred card at all breakpoints.
2. Fields labelled with Lucide icons (`User`, `Mail`, `MessageSquare`, `Send`).
3. Submit button shows animated spinner + disabled state while sending.
4. Direct email link at card bottom for quick one-click contact.

---

### H. UI & Color Harmony Refinements
1. **Contact Section Icons**:
   - Switched input field icons (`User`, `Mail`, `MessageSquare`) from cyan/aqua to crisp `text-white` to match the minimalist theme.
   - Replaced cyan direct email link with elegant `text-neutral-300 hover:text-white`.

2. **Experience / Timeline Cleanups**:
   - Completely removed the `"Career Timeline"` tag text.
   - Reduced the spacing between the heading (`My Journey & Experience`) and the subheading description.
   - Increased the subheading text size (`text-base sm:text-lg text-neutral-300`) for improved readability.
   - Replaced cyan/green date badges with a clean white/grey gradient badge (`bg-gradient-to-r from-white/10 to-white/5 text-neutral-200 border border-white/20`).
   - Cleaned bullet points to neutral grey with white hover transition.

3. **Projects Cards & Badges Theme Adjustment**:
   - Removed the horizontal scroller inside cards by using flex-wrapping (`flex-wrap`) for technology tags.
   - Replaced green/aqua badge and card borders with the theme's royal blue shades (`border-royal/40 hover:border-royal`, `shadow-royal/20`).
   - Replaced green/aqua pills with clean white-bordered badges and royal blue accents.

---

### I. Documentation & Asset Updates
1. **Homepage Screenshot Asset**:
   - Added clean screenshot of the hero page at `public/assets/projects/hero-preview.jpg`.
2. **README.md Overhaul**:
   - Fixed broken relative image path syntax (`./public/assets/projects/hero-preview.jpg`).
   - Completely updated README.md with Unnati Gaur's correct profile, accurate tech stack (React 19, Three.js, R3F, Motion, Tailwind v4, EmailJS), features, project structure, getting started commands, key sections overview, and contact details.

---

### J. Project Card Update: Aura — Mood-Based Music Player
1. **Replaced AI & Full-Stack card**:
   - Replaced old "Expression Detector Moody Player" card with **Aura — Mood-Based Music Player**.
   - Added live URL: `https://aura-sync-music-player.onrender.com`.
   - Captured and added clean screenshot `public/assets/projects/aura-sync-music-player.png`.
   - Highlighted real-time mood & gesture scanning (`face-api.js`), persistent player controls, dynamic stations, and AI music companion.

---

## 4. Verification & Build Status
- **Build Command**: `npm run build`
- **Bundler**: Vite v6.1.1
- **Status**: Production build verified successfully with 0 errors.
