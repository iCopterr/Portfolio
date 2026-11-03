// Project content is kept separate from presentation. Optional links are omitted when unavailable.
export const projectFilters = ["All", "Web Development", "Desktop / Automation", "Game Development", "Mobile Development", "Python / Other"]

export const projects = [
  {
    "id": "sports-commerce",
    "title": "Sports E-Commerce Web Application",
    "category": "Full Stack Web Development",
    "filter": "Web Development",
    "shortDescription": "A university group project connecting a sports equipment storefront with product administration, authentication, and a MySQL backend.",
    "detailedDescription": "A full-stack sports equipment e-commerce application developed as a university group project, featuring product management, customer-facing shopping features, and an administrative interface.",
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MySQL"
    ],
    "features": [
      "Product catalog and customer-facing shopping interface",
      "User authentication and sessions",
      "Product and administrative CRUD operations",
      "Image uploads and database integration"
    ],
    "technicalHighlights": [
      "REST-style backend routes",
      "Relational database management",
      "Session-based authentication",
      "Full-stack application integration"
    ],
    "contributions": [
      "Full-stack developer in the university group project: built backend APIs and session-based authentication with Node.js, Express.js, and MySQL; integrated image uploads."
    ],
    "status": "Academic project",
    "featured": true,
    "icon": "ShoppingCart"
  },
  {
    "id": "inazuma",
    "title": "Inazuma Auto Farm — Desktop Automation Tool",
    "category": "Desktop Software / Computer Vision / Automation",
    "filter": "Desktop / Automation",
    "shortDescription": "A Windows desktop application using computer vision to recognize game UI and automate repetitive workflows. Distributed to 50+ real users.",
    "detailedDescription": "A personal desktop automation project combining a Tkinter interface, image recognition, workflow control, and license activation. Demonstrates desktop application development and automation; it is not an official integration with the game developer.",
    "technologies": [
      "Python",
      "OpenCV",
      "NumPy",
      "PyAutoGUI",
      "PyDirectInput",
      "Tkinter",
      "Windows",
      "HTTP / JSON",
      "Google Apps Script"
    ],
    "features": [
      "OpenCV template matching and automated mouse / keyboard input",
      "Multiple automation modes and state-based workflow control",
      "Tkinter GUI with Start/Stop controls and keyboard shortcuts",
      "License activation and device-bound validation",
      "30-minute trial mode",
      "Automatic workflow restart and recovery"
    ],
    "technicalHighlights": [
      "Screenshot analysis using NumPy and OpenCV",
      "Configurable template-matching thresholds",
      "HTTP / JSON license activation",
      "Local license and trial data handling",
      "Windows application distribution"
    ],
    "contributions": [
      "Developed and distributed the desktop automation application.",
      "Worked on computer vision, workflow logic, the desktop interface, and licensing."
    ],
    "status": "Distributed to users",
    "featured": true,
    "icon": "ScanLine",
    "metric": "50+ Users",
    "metricNote": "Personal project metric, reported by the developer.",
    "demoUrl": "https://www.youtube.com/watch?v=zbvZA9tSEcc",
    "demoLabel": "Watch Demo",
    "image": "https://i.ytimg.com/vi/zbvZA9tSEcc/hqdefault.jpg"
  },
  {
    "id": "feed-your-pet",
    "title": "Feed Your Pet — Roblox Pet Simulator",
    "category": "Game Development / Client-Server Systems",
    "filter": "Game Development",
    "shortDescription": "A pet simulator prototype exploring collection, risk-based feeding, persistent player data, and a client-server economy.",
    "detailedDescription": "An AI-assisted Roblox game centered around hatching, placing, feeding, and growing collectible pets. Current design uses merchant food purchases and a rescue / growth-reset loop after failed feeding.",
    "technologies": [
      "Luau",
      "Roblox Studio",
      "Rojo",
      "Git",
      "AI-Assisted Development"
    ],
    "features": [
      "Pet hatching, collection, inventory, and placement",
      "Randomized feeding and growth outcomes",
      "Food purchasing and merchant restocks",
      "Pet income generation",
      "Player data persistence",
      "Interactive interfaces and animations"
    ],
    "technicalHighlights": [
      "Modular server services and client controllers",
      "Shared configuration modules and server-side validation",
      "DataStore persistence with versioned records",
      "Player sessions, autosave, and shutdown saves",
      "Rojo source synchronization and Git version control",
      "Verification scripts and development documentation"
    ],
    "contributions": [
      "Gameplay design and feature specifications",
      "AI-supported code integration, debugging, and iterative testing"
    ],
    "status": "Prototype / Pre-production",
    "featured": false,
    "icon": "PawPrint",
    "developmentApproach": "Used AI coding tools to support implementation while working on gameplay design, feature planning, integration, testing, and iterative refinement.",
    "demoUrl": "https://www.roblox.com/games/127663486570625/FEED-YOUR-PETS",
    "demoLabel": "Play on Roblox"
  },
  {
    "id": "trash-collector",
    "title": "Trash Collector Simulator — Roblox Simulation Game",
    "category": "Game Development / Economy Systems",
    "filter": "Game Development",
    "shortDescription": "A simulation game about collecting randomized trash, earning currency, hatching pets, and unlocking zones through progression.",
    "detailedDescription": "An AI-assisted Roblox simulation game with eight themed gameplay zones. The Roblox Studio place holds the complete implementation; the development repository covers documentation and a partial Rojo migration.",
    "technologies": [
      "Luau",
      "Roblox Studio",
      "Git",
      "Rojo (Partial Integration)",
      "AI-Assisted Development"
    ],
    "features": [
      "Eight themed gameplay zones",
      "Randomized trash collection and interactive skill checks",
      "Backpack inventory and item selling",
      "Pet hatching and equipment",
      "Rare trash mutations and in-game currencies",
      "Tool crate rewards and zone unlocking"
    ],
    "technicalHighlights": [
      "Client-server separation",
      "Server-authoritative reward calculations",
      "Configurable economy and progression",
      "Weighted random reward selection",
      "Server-side input validation",
      "Modular collection / selling services and testing checklists"
    ],
    "contributions": [
      "Game mechanics design and system planning",
      "AI-supported code integration and iterative testing"
    ],
    "status": "In Development",
    "featured": false,
    "icon": "Recycle",
    "developmentApproach": "Used AI coding tools to support implementation while working on gameplay design, feature planning, integration, testing, and iterative refinement.",
    "demoUrl": "https://www.roblox.com/games/97825563424125/Trash-Collector-Simulation",
    "demoLabel": "Play on Roblox"
  },
  {
    "id": "fitness",
    "title": "Fitness Tracking Mobile Application",
    "category": "Mobile Application Development",
    "filter": "Mobile Development",
    "shortDescription": "A Flutter application for logging workouts, reviewing activity history, tracking streaks, and visualizing progress.",
    "detailedDescription": "An academic fitness tracking application with local SQLite storage for workout records and activity history.",
    "technologies": [
      "Flutter",
      "Dart",
      "SQLite"
    ],
    "features": [
      "Workout logging",
      "Activity history",
      "Streak tracking",
      "SQLite local storage",
      "Progress visualizations"
    ],
    "technicalHighlights": [
      "Local relational data storage",
      "Flutter / Dart mobile UI",
      "Progress visualization from recorded activity"
    ],
    "contributions": [
      "Implemented application logic, multi-page navigation, and SQLite local storage as part of the group project."
    ],
    "status": "Academic project",
    "featured": false,
    "icon": "Activity"
  },
  {
    "id": "voice",
    "title": "Voice Authentication System",
    "category": "Python / Digital Signal Processing",
    "filter": "Python / Other",
    "shortDescription": "A Python voice verification project comparing frequency-domain audio features using FFT and cosine similarity.",
    "detailedDescription": "An academic exploration of signal processing for voice verification. Audio is normalized and transformed into frequency-domain features for threshold-based comparisons. This is an experimental project, not a commercially validated biometric system.",
    "technologies": [
      "Python",
      "NumPy",
      "FFT",
      "Cosine Similarity", "SciPy", "SoundDevice"
    ],
    "features": [
      "Voice recording",
      "Audio normalization",
      "FFT-based feature extraction",
      "Similarity calculation",
      "Threshold-based decisions"
    ],
    "technicalHighlights": [
      "Frequency-domain audio processing",
      "Cosine similarity of extracted features",
      "Configurable decision threshold"
    ],
    "contributions": [
      "Worked on audio processing and similarity-based voice verification in an academic project."
    ],
    "status": "Academic project",
    "featured": false,
    "icon": "AudioLines"
  }
]
