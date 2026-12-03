export const myProjects = [
  {
    id: 1,
    title: "Aura Sync — Face Expression Detector & AI Music Player",
    category: "Full-Stack & AI",
    featured: true,
    description:
      "Full-stack MVC AI music player that detects real-time facial expressions and gestures via webcam to dynamically curate and synchronize mood-aligned music.",
    subDescription: [
      "Runs 100% browser-side facial expression & gesture detection (face-api.js TinyFaceDetector + FaceExpressionNet, gesture.detector.js) with zero external model CDN dependency.",
      "Engineered MVC backend with Node.js, Express 5, EJS, MongoDB (automatic in-memory fallback), JWT + bcryptjs auth, and instant Guest Demo login.",
      "Built Web Audio API frequency visualizer, mood stations, search/genre filters, persistent audio player, and real-time Socket.IO AI DJ Lounge (@google/genai).",
      "Deployed on Render using render.yaml with health checks and graceful API/DB fallbacks.",
    ],
    href: "https://aura-sync-music-player.onrender.com",
    liveDemo: "https://aura-sync-music-player.onrender.com",
    repoUrl: "https://github.com/gaurunnati01-dev/face-expression-detector-music-player",
    logo: "/assets/projects/aura-sync-music-player.png",
    image: "/assets/projects/aura-sync-music-player.png",
    tags: [
      { id: 1, name: "Node.js & Express", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "face-api.js", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Socket.IO", path: "/assets/logos/react.svg" },
      { id: 4, name: "Gemini AI", path: "/assets/logos/git.svg" },
    ],
  },
  {
    id: 2,
    title: "REJOUICE® — Interaction & Motion Clone",
    category: "Creative Frontend",
    featured: true,
    description:
      "High-fidelity interaction and motion study crafted with React 19, TypeScript (strict), Tailwind CSS v4, Lenis smooth scroll, SplitType, and GSAP ScrollTrigger.",
    subDescription: [
      "Engineered typography reveals with SplitType + GSAP ScrollTrigger and automatic document.fonts.ready layout refresh.",
      "Implemented scroll-reversing marquee, clip-path curtain reveals, full-screen menu overlay, and responsive pinned horizontal work track.",
      "Verified strict TypeScript build producing a 131.30 kB gzipped production bundle deployed on Vercel.",
    ],
    href: "https://rejouice-six.vercel.app",
    liveDemo: "https://rejouice-six.vercel.app",
    repoUrl: "https://github.com/gaurunnati01-dev/UI-clone-of-rejouice-",
    logo: "/assets/projects/rejouice-clone.png",
    image: "/assets/projects/rejouice-clone.png",
    tags: [
      { id: 1, name: "React 19", path: "/assets/logos/react.svg" },
      { id: 2, name: "TypeScript", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "GSAP & Lenis", path: "/assets/logos/vitejs.svg" },
      { id: 4, name: "Tailwind CSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 3,
    title: "Interactive 3D Developer Portfolio (my-3d-portfolio)",
    category: "3D & Interactive UI",
    featured: true,
    description:
      "Multi-section interactive 3D developer showcase powered by Three.js (@react-three/fiber, @react-three/drei), GSAP ScrollTrigger, Lenis, and fluid responsive typography.",
    subDescription: [
      "Rendered real-time 3D planetary orbital hero with interactive cursor physics and custom asset loading fallback.",
      "Built pinned Work marquee, animated project row previews, ServiceSummary parallax scroll triggers, and responsive clamp() typography.",
      "Audited and deployed from personal/unnati-gaur branch to Vercel with 0 build errors.",
    ],
    href: "https://my-3d-portfolio-blond.vercel.app",
    liveDemo: "https://my-3d-portfolio-blond.vercel.app",
    repoUrl: "https://github.com/gaurunnati01-dev/my-3d-portfolio",
    logo: "/assets/projects/my-3d-portfolio.png",
    image: "/assets/projects/my-3d-portfolio.png",
    tags: [
      { id: 1, name: "Three.js / R3F", path: "/assets/logos/threejs.svg" },
      { id: 2, name: "React 19", path: "/assets/logos/react.svg" },
      { id: 3, name: "GSAP ScrollTrigger", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "Tailwind CSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 4,
    title: "Pravāha — Team & Task Management System",
    category: "Full-Stack & Workflow",
    featured: true,
    description:
      "Enterprise-grade role-based operations and workflow portal (Tasks & Delegation, Leaves & Permits, Issues & Blockers, Shared Documents, Team Directory).",
    subDescription: [
      "Built a unified workflow state machine (DRAFT -> ASSIGNED -> IN_PROGRESS -> SUBMITTED -> COMPLETED) with atomic leave balance tracking and blocker escalation.",
      "Enforced 4-layer defense-in-depth RBAC/BOLA authorization (Admin, Manager, Staff, Viewer) with JWT + hashed refresh token rotation.",
      "Designed warm editorial frontend with Fraunces, Inter, and JetBrains Mono (6.92 kB gzipped CSS, 87.90 kB gzipped JS).",
    ],
    href: "https://github.com/gaurunnati01-dev/management-system-in-small-group",
    liveDemo: "https://github.com/gaurunnati01-dev/management-system-in-small-group",
    repoUrl: "https://github.com/gaurunnati01-dev/management-system-in-small-group",
    logo: "/assets/projects/management-system.png",
    image: "/assets/projects/management-system.png",
    tags: [
      { id: 1, name: "React & Vite", path: "/assets/logos/react.svg" },
      { id: 2, name: "Node.js & Express", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Tailwind CSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "RBAC Security", path: "/assets/logos/git.svg" },
    ],
  },
  {
    id: 5,
    title: "Chaudhary Mobile Centre (MobileApp)",
    category: "E-Commerce & Full-Stack",
    featured: true,
    description:
      "Multi-route mobile device retail store and repair service application built with React 18, Material UI v5, Framer Motion, React Router v6, and Axios.",
    subDescription: [
      "Implemented dark/light Material UI theming, animated promotional hero slider, and multi-category product filtering (Mobiles, Accessories, Wearables, Repair).",
      "Engineered persistent AuthContext and CartContext flows covering ProductDetail, Offers, Cart, Checkout, and RepairService booking.",
      "Fixed SPA fallback routing and ESLint config for clean production bundles (257.88 kB gzipped main.js).",
    ],
    href: "https://github.com/gaurunnati01-dev/MobileApp",
    liveDemo: "https://github.com/gaurunnati01-dev/MobileApp",
    repoUrl: "https://github.com/gaurunnati01-dev/MobileApp",
    logo: "/assets/projects/mobile-app.png",
    image: "/assets/projects/mobile-app.png",
    tags: [
      { id: 1, name: "React 18", path: "/assets/logos/react.svg" },
      { id: 2, name: "Material UI v5", path: "/assets/logos/css3.svg" },
      { id: 3, name: "Framer Motion", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "React Router", path: "/assets/logos/git.svg" },
    ],
  },
  {
    id: 6,
    title: "GTA VI Interactive Landing Page",
    category: "Motion & Animation",
    featured: false,
    description:
      "Motion-driven gaming landing experience featuring an SVG clip-mask preloader reveal, cursor-tracked layered parallax scenery, and custom Pricedown typography.",
    subDescription: [
      "Choreographed GSAP timeline intro using an animated SVG VI clip-mask before revealing layered sky, skyline, and character focal depth.",
      "Implemented multi-plane mousemove parallax tracking and custom Pricedown display typography with Tailwind CSS v4 (99.86 kB gzipped JS).",
    ],
    href: "https://github.com/gaurunnati01-dev/GTA-5-landing-page",
    liveDemo: "https://github.com/gaurunnati01-dev/GTA-5-landing-page",
    repoUrl: "https://github.com/gaurunnati01-dev/GTA-5-landing-page",
    logo: "/assets/projects/gta5-clone.png",
    image: "/assets/projects/gta5-clone.png",
    tags: [
      { id: 1, name: "React 19", path: "/assets/logos/react.svg" },
      { id: 2, name: "GSAP", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Tailwind CSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "Vite", path: "/assets/logos/vitejs.svg" },
    ],
  },
  {
    id: 7,
    title: "Creative Developer Portfolio (demo-portfolio)",
    category: "Responsive Design",
    featured: false,
    description:
      "Editorial front-end showcase crafted with semantic HTML5, CSS3, and Tailwind CSS, featuring bold Swiss-grid hierarchy and live status bar.",
    subDescription: [
      "Designed minimalist Swiss editorial typography paired with live local time updates and sticky 2017–2018 milestone sections.",
      "Built multi-column visual galleries and client testimonial showcase grid with overflow-x safety.",
    ],
    href: "https://github.com/gaurunnati01-dev/demo-portfolio",
    liveDemo: "https://github.com/gaurunnati01-dev/demo-portfolio",
    repoUrl: "https://github.com/gaurunnati01-dev/demo-portfolio",
    logo: "/assets/projects/demo-portfolio.png",
    image: "/assets/projects/demo-portfolio.png",
    tags: [
      { id: 1, name: "HTML5", path: "/assets/logos/html5.svg" },
      { id: 2, name: "CSS3", path: "/assets/logos/css3.svg" },
      { id: 3, name: "Tailwind CSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "Git", path: "/assets/logos/git.svg" },
    ],
  },
  {
    id: 8,
    title: "Self-Updating FDE Portfolio Engine",
    category: "AI Pipeline & CI",
    featured: true,
    description:
      "CI-automated Next.js static export that ingests GitHub repos, caches commit SHAs, and generates Groq Llama 3.3 summaries with hard fallbacks.",
    subDescription: [
      "Runs automated ingestion in GitHub Actions (deploy-portfolio.yml) without exposing secrets or breaking on API rate limits.",
      "Caches processed repositories via commit SHAs in data/cache.json and falls back deterministically to repo descriptions and READMEs.",
      "Verified with 5/5 node --test unit & resilience tests passing, 103 kB First Load JS, and 0 TypeScript errors.",
    ],
    href: "https://gaurunnati01-dev.github.io/",
    liveDemo: "https://gaurunnati01-dev.github.io/",
    repoUrl: "https://github.com/gaurunnati01-dev/gaurunnati01-dev.github.io",
    logo: "/assets/projects/hero-preview.jpg",
    image: "/assets/projects/hero-preview.jpg",
    tags: [
      { id: 1, name: "Next.js Export", path: "/assets/logos/react.svg" },
      { id: 2, name: "Groq Llama 3.3", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "GitHub Actions", path: "/assets/logos/git.svg" },
      { id: 4, name: "TypeScript", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 9,
    title: "Smooth Motion & Locomotive Web Experience",
    category: "Motion & Animation",
    featured: false,
    description:
      "Visually engaging smooth-scroll and parallax storytelling experience built with Locomotive Scroll concepts, HTML5, CSS3, and vanilla JavaScript.",
    subDescription: [
      "Integrated smooth scrolling physics and dynamic scroll-driven reveal timing.",
      "Paired lightweight vanilla scripts with responsive layouts and editorial visual hierarchy.",
    ],
    href: "https://github.com/gaurunnati01-dev/locomotive-scroll-website",
    liveDemo: "https://github.com/gaurunnati01-dev/locomotive-scroll-website",
    repoUrl: "https://github.com/gaurunnati01-dev/locomotive-scroll-website",
    logo: "/assets/projects/locomotive-effect.png",
    image: "/assets/projects/locomotive-effect.png",
    tags: [
      { id: 1, name: "JavaScript", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "HTML5", path: "/assets/logos/html5.svg" },
      { id: 3, name: "CSS3", path: "/assets/logos/css3.svg" },
    ],
  },
  {
    id: 10,
    title: "UPI Sentinel Core — Real-Time Fraud Detection",
    category: "ML & Fintech",
    featured: true,
    description:
      "Low-latency fraud prevention switch for Unified Payments Interface (UPI) transactions powered by an ML ensemble and SHAP local explainability.",
    subDescription: [
      "Combined Random Forest (96.8% accuracy, 0.974 AUC-ROC), Deep Neural Network MLP, SVM, Decision Tree, and Logistic Regression.",
      "Built Bank IFSC verification, Great-Circle Haversine Geo-Velocity impossible-travel detection, and VPA risk scanning.",
      "Deployed with Flask 3.0, TensorFlow 2.13, Scikit-Learn, and a high-contrast financial interface.",
    ],
    href: "https://upi-fraud-detection.onrender.com",
    liveDemo: "https://upi-fraud-detection.onrender.com",
    logo: "/assets/projects/upi-fraud-detection.png",
    image: "/assets/projects/upi-fraud-detection.png",
    tags: [
      { id: 1, name: "Python / Flask", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "TensorFlow", path: "/assets/logos/react.svg" },
      { id: 3, name: "Scikit-Learn", path: "/assets/logos/html5.svg" },
      { id: 4, name: "SHAP", path: "/assets/logos/git.svg" },
    ],
  },
  {
    id: 11,
    title: "UI Cloning of K72 Agency",
    category: "Creative Frontend",
    featured: false,
    description:
      "Agile Montreal creative agency website study built with React and Tailwind CSS, featuring bold grid transitions and fluid cross-device layout.",
    subDescription: [
      "Recreated K72 visual rhythm using modular React components and responsive Tailwind utilities.",
      "Focused on high-contrast typography, clean visual cards, and snappy route transitions.",
    ],
    href: "https://github.com/gaurunnati01-dev",
    liveDemo: "https://github.com/gaurunnati01-dev",
    logo: "/assets/projects/72.png",
    image: "/assets/projects/72.png",
    tags: [
      { id: 1, name: "React", path: "/assets/logos/react.svg" },
      { id: 2, name: "Tailwind CSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 3, name: "HTML5", path: "/assets/logos/html5.svg" },
    ],
  },
];

export const mySocials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/unnatigaur01-developer",
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "GitHub",
    href: "https://github.com/gaurunnati01-dev",
    icon: "/assets/logos/github.svg",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/decodedbyunnati/",
    icon: "/assets/socials/instagram.svg",
  },
  {
    name: "Email",
    href: "mailto:gaurunnati01@gmail.com",
    icon: "/assets/socials/whatsApp.svg",
  },
];

export const experiences = [
  {
    title: "B.Tech Computer Science & Engineering",
    date: "2022 – 2026",
    contents: [
      "Completed B.Tech in Computer Science & Engineering with strong foundations in data structures, algorithms, operating systems, DBMS, and distributed web engineering.",
      "Built full-stack web apps, ML fraud detection services, and motion-rich UI systems across 10+ repositories.",
      "Focused on responsive accessibility, static-first performance, and transparent architectural documentation.",
    ],
  },
  {
    title: "Self-Directed Full-Stack & Motion Engineering",
    date: "2023 – 2025",
    contents: [
      "Progressed from semantic HTML5/CSS3 and ES6+ JavaScript into React, TypeScript, Tailwind CSS, GSAP, Lenis, and Three.js.",
      "Built backend services with Node.js, Express, REST APIs, JWT auth, MongoDB/in-memory adapters, and Socket.IO real-time messaging.",
      "Studied production agency aesthetics by engineering clones of Rejouice, K72 Agency, and GTA VI parallax landing flows.",
    ],
  },
  {
    title: "Full-Stack Developer Intern — MOUTUPS",
    date: "2025 – 2026",
    contents: [
      "Completed Full-Stack Developer Internship at MOUTUPS building production web experiences with designers and senior engineers.",
      "Developed scalable React interfaces alongside Node.js/Express REST APIs, cloud database schemas, and role-based access control.",
      "Participated in code reviews, agile sprint delivery, component design systems, and automated deployment pipelines.",
    ],
  },
];

export const fdePrinciples = [
  {
    step: "01 · DISCOVER",
    title: "Audit Live Systems First",
    body: "Inspect git history, runtime logs, and live deployments before writing new abstractions.",
  },
  {
    step: "02 · DEFINE",
    title: "Lock Free-Tier Boundaries",
    body: "Design explicit rate-limit budgets, scope cuts, and deterministic failure paths upfront.",
  },
  {
    step: "03 · DESIGN",
    title: "Static-First & Zero Secrets",
    body: "Keep keys out of client bundles with static exports and Git-backed JSON caches.",
  },
  {
    step: "04 · BUILD",
    title: "Graceful Fallbacks Always",
    body: "Pair every AI or database call with schema validation and reliable offline/fallback modes.",
  },
  {
    step: "05 · DEPLOY",
    title: "CI-Gated Releases",
    body: "Automate builds via GitHub Actions, Vercel, and Render with strict compile checks.",
  },
  {
    step: "06 · OBSERVE",
    title: "Verify Visual & HTTP Health",
    body: "Capture real 1440×900 homepage screenshots and verify status codes after every push.",
  },
  {
    step: "07 · ADOPT",
    title: "Scannable Under Two Minutes",
    body: "Structure interfaces so hiring teams verify live demos and architecture at a glance.",
  },
  {
    step: "08 · LEARN",
    title: "Honest System Limits",
    body: "Document exact trade-offs, test coverage, and deferred migrations candidly.",
  },
];
