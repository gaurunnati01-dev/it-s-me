export const myProjects = [
  {
    id: 1,
    title: "Aura Sync — Face Expression Detector & AI Music Player",
    category: "Full-Stack & AI",
    featured: true,
    description:
      "Full-stack MVC AI music player that detects real-time facial expressions and gestures via webcam to dynamically curate mood-aligned music (first load ~40s on Render free tier).",
    subDescription: [
      "Runs browser-side facial expression & gesture detection (face-api.js weights served locally from /public/models, gesture.detector.js) without streaming video frames off-device.",
      "Engineered MVC backend with Node.js, Express 5, EJS, MongoDB (automatic in-memory fallback), JWT + bcryptjs auth, and instant Guest Demo login.",
      "Built Web Audio API frequency visualizer, mood stations, search/genre filters, and real-time Socket.IO AI DJ Lounge (@google/genai).",
      "Includes 6-endpoint smoke verifier (test-endpoints.js) and Render Blueprint (render.yaml).",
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
    title: "Pravāha — Team & Task Management System",
    category: "Full-Stack & Workflow",
    featured: true,
    description:
      "Role-based operations and workflow portal unifying task delegation, leave accounting, blocker escalation, and shared documents.",
    subDescription: [
      "Built a unified workflow state machine (DRAFT -> ASSIGNED -> IN_PROGRESS -> SUBMITTED -> COMPLETED), executive KPI bar, and CSV exports (/api/export).",
      "Enforced 4-layer RBAC/BOLA authorization (Admin, Manager, Staff, Viewer) with 1-click demo role login and JWT + hashed refresh token rotation.",
      "19/19 Jest integration tests pass in 8.72s (tests/api.test.js); frontend Vite build compiles cleanly (88.57 kB gzipped JS) and runs live on Render.",
    ],
    href: "https://pravaha-management-system.onrender.com/",
    liveDemo: "https://pravaha-management-system.onrender.com/",
    repoUrl: "https://github.com/gaurunnati01-dev/management-system-in-small-group",
    logo: "/assets/projects/management-system.png",
    image: "/assets/projects/management-system.png",
    tags: [
      { id: 1, name: "React & Vite", path: "/assets/logos/react.svg" },
      { id: 2, name: "Node.js & Express", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Tailwind CSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "JWT RBAC", path: "/assets/logos/git.svg" },
    ],
  },
  {
    id: 3,
    title: "Self-Updating FDE Portfolio Engine",
    category: "AI Pipeline & CI",
    featured: true,
    description:
      "CI-automated Next.js static export that ingests GitHub repositories with commit-SHA caching and deterministic metadata fallbacks.",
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
      { id: 2, name: "GitHub Actions", path: "/assets/logos/git.svg" },
      { id: 3, name: "Groq Llama 3.3", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "TypeScript", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 4,
    title: "U-GAUR — Everyday E-Commerce App",
    category: "E-Commerce & Full-Stack",
    featured: true,
    description:
      "Amazon/Flipkart-inspired storefront powered by a 194-item live catalog API, India Postal Pincode ETA lookup, variant selectors, Lightning Deals, and an interactive UPI/Card Payment Gateway with GST invoice.",
    subDescription: [
      "Engineered a warm editorial light palette (#FAF7F2, #C85A17 accent) with SF Pro Display typography and interactive homepage motion scenes.",
      "Integrated live 194-item DummyJSON catalog API + India Postal Pincode API with offline fallback, variant choices, Lightning Deals, and 2-product comparison tray.",
      "Built multi-step Checkout with a sandboxed Payment Gateway (UPI QR Intent, Luhn-validated Card / RuPay, Netbanking, 3DS OTP & Failure/Retry idempotency) plus GST receipt & live order tracking.",
    ],
    href: "https://ugaur.vercel.app/",
    liveDemo: "https://ugaur.vercel.app/",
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
    id: 5,
    title: "Rejouice Interaction & Motion Study",
    category: "Creative Frontend",
    featured: false,
    description:
      "Interaction and motion study crafted with React 19, strict TypeScript, Tailwind CSS v4, Lenis smooth scroll, SplitType, and GSAP ScrollTrigger.",
    subDescription: [
      "Engineered typography reveals with SplitType + GSAP ScrollTrigger and automatic document.fonts.ready layout refresh.",
      "Implemented scroll-reversing marquee, clip-path curtains, menu overlay, and pinned horizontal work track.",
      "Downsized hero media from 5.14 MB to 1.09 MB Mixkit video; strict TypeScript Vite build outputs 131.30 kB gzipped JS.",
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
    id: 6,
    title: "Interactive 3D Developer Portfolio (my-3d-portfolio)",
    category: "3D & Interactive UI",
    featured: false,
    description:
      "Multi-section interactive 3D developer showcase powered by Three.js (@react-three/fiber, @react-three/drei), GSAP ScrollTrigger, Lenis, and fluid typography.",
    subDescription: [
      "Rendered real-time 3D planetary orbital hero with interactive cursor physics and custom 2.5s loader fallback.",
      "Fixed GSAP ScrollTrigger plugin registrations across sections and applied responsive clamp() typography.",
      "Deployed from personal/unnati-gaur branch to Vercel with 0 build errors.",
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
    id: 7,
    title: "Editorial Portfolio Layout Study (demo-portfolio)",
    category: "Responsive Design",
    featured: false,
    description:
      "Zero-build Swiss-grid front-end showcase crafted with semantic HTML5, CSS3, and Tailwind CSS.",
    subDescription: [
      "Designed minimalist Swiss editorial typography paired with live local time ticker and sticky 2017–2018 milestone sections.",
      "Fixed POSIX asset paths and overflow-x viewport clipping for clean 1440x900 rendering.",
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
    title: "Smooth Motion & Locomotive Web Experience",
    category: "Motion & Animation",
    featured: false,
    description:
      "Smooth-scroll and parallax storytelling study built with Locomotive Scroll concepts, HTML5, CSS3, and vanilla JavaScript.",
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
    title: "Full-Stack Intern (Completed) — Moutups (Bangalore)",
    date: "Aug. 2025 – Oct. 2026",
    contents: [
      "Built and maintained 5+ responsive UI components and features for B2B and B2C portals using React and React Native.",
      "Developed frontend screens and backend integrations for a live Progressive Web App (PWA) and a job recruiter application.",
      "Built 7+ backend services and API integrations with Node.js, Express, and Python, connecting frontend flows to SQL data.",
      "Fixed 50+ bugs and improved performance of JavaScript and AWS-based features by 95%; collaborated across product, QA, and design teams.",
    ],
  },
  {
    title: "B.Tech CSE — Dr. A.P.J. Abdul Kalam Technical University, Uttar Pradesh, Lucknow",
    date: "Aug. 2022 – May 2026",
    contents: [
      "Completed Bachelor of Technology in Computer Science & Engineering with CGPA 7.45 / 10 (74.5%, First Division).",
      "Core coursework in Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, Software Engineering, and Machine Learning.",
      "Engineered full-stack web apps, browser computer-vision integrations (face-api.js, MediaPipe), and CI-automated portfolios across 8+ repositories.",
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
    title: "Progressive Disclosure UX",
    body: "Surface Problem & Measured Result first so hiring teams verify impact fast.",
  },
  {
    step: "08 · LEARN",
    title: "Honest System Limits",
    body: "Document exact trade-offs, cold starts, and retire risky prototypes candidly.",
  },
];
