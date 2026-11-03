// Project content is kept separate from presentation. Optional links are omitted when unavailable.
export const projectFilters = ["All", "Web Development", "Desktop / Automation", "Game Development", "Mobile Development", "Python / Other"]

export const projects = [
  {
    "id": "sports-commerce",
    "title": "Chomthip Sport — E-Commerce Web Application",
    "category": "Full Stack Web Development",
    "filter": "Web Development",
    "shortDescription": "A university group project with a sports equipment storefront, multi-criteria product search, and an admin interface backed by Express and MySQL.",
    "detailedDescription": "Chomthip Sport is a full-stack sports equipment e-commerce application developed as a university group project. Customers can browse and filter products, while administrators use a session-authenticated interface to manage products, images, and profiles.",
    "technologies": [
      "Node.js",
      "Express.js",
      "MySQL",
      "JavaScript",
      "HTML",
      "CSS",
      "Multer",
      "Express Session"
    ],
    "features": [
      "Customer storefront with a browsable sports equipment catalog",
      "Product search and filtering by keyword, category, brand, product type, and price range",
      "Session-based administrator sign-in and protected product / profile management routes",
      "Product creation, viewing, editing, and deletion through the admin interface",
      "Multiple product image uploads, image replacement, and file cleanup"
    ],
    "technicalHighlights": [
      "Express backend endpoints for product retrieval and management",
      "MySQL connection pooling for database access",
      "Parameterized SQL queries for product retrieval and management",
      "Express Session for administrator authentication and route protection",
      "Multer for handling multiple uploaded product images",
      "Image replacement and cleanup alongside product updates"
    ],
    "contributions": [
      "Worked as a full-stack developer in the university group project, developing the storefront and administrative interface.",
      "Implemented product endpoints, MySQL integration, and multi-criteria search and filtering.",
      "Implemented administrator sessions, protected management routes, and product CRUD with image upload / replacement handling."
    ],
    "status": "Academic project",
    "featured": true,
    "icon": "ShoppingCart",
    "githubUrl": "https://github.com/iCopterr/Sports-Equipment-E-commerce-Website"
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
      "Tkinter GUI with Start/Stop controls, mode selection, and keyboard shortcuts",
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
      "Developed and distributed the Windows desktop application to more than 50 real users.",
      "Implemented OpenCV template matching, configurable detection thresholds, automated inputs, and state-based workflow control across multiple automation modes.",
      "Built the Tkinter interface with mode selection, Start/Stop controls, and keyboard shortcuts.",
      "Integrated online license activation, device-based validation, and a 30-minute trial mode."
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
      "Designed the pet simulation prototype and feature specifications for hatching, collection, feeding, and progression.",
      "Used AI coding tools to support integration of randomized feeding, food purchasing, pet growth, and virtual economy mechanics.",
      "Worked with modular client-server services, shared configuration, server-side validation, inventory management, and DataStore / player-session handling.",
      "Used Rojo, Git, project documentation, and verification scripts for debugging, iterative development, and testing."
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
      "Pet hatching, pet equipment, and equipment upgrades",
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
      "Designed collection, inventory, and zone progression mechanics using an AI-assisted development workflow.",
      "Integrated collection skill checks, pet hatching, equipment upgrades, and in-game currency systems with AI coding support.",
      "Worked with server-authoritative rewards, weighted random item selection, and configurable economy systems.",
      "Organized development through architecture documentation, testing checklists, and partial Rojo source integration."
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
    "title": "Wirtz Ballon d’Or Fitness — Workout Tracking Application",
    "category": "Mobile Application Development",
    "filter": "Mobile Development",
    "shortDescription": "A Flutter workout tracker with exercise records, local SQLite persistence, consecutive-day streaks, and interactive seven-day activity charts.",
    "detailedDescription": "Wirtz Ballon d’Or Fitness is a university group project for recording workout sessions, managing exercises, and monitoring activity progress. Related Workout and Exercise records are stored locally in SQLite, with mobile screens for workout management, exercise details, and progress monitoring.",
    "technologies": [
      "Flutter",
      "Dart",
      "SQLite",
      "sqflite",
      "fl_chart"
    ],
    "features": [
      "Create, view, edit, and delete workout sessions and exercise records",
      "Record workout categories, sets, repetitions, weights, and duration",
      "Review workout history and exercise details across multiple screens",
      "Track streaks based on consecutive activity dates",
      "Explore interactive line charts of workout frequency over the previous seven days",
      "Persist workout and exercise data locally with SQLite"
    ],
    "technicalHighlights": [
      "Related Workout and Exercise data models for structured session and exercise records",
      "SQLite CRUD operations through sqflite",
      "Date-based calculations for consecutive-day activity streaks",
      "Seven-day workout frequency visualization with fl_chart",
      "Flutter interfaces and multi-page navigation for workout and progress management"
    ],
    "contributions": [
      "Implemented application logic and mobile interfaces for workout management, exercise details, and progress monitoring as part of the group project.",
      "Designed Workout / Exercise models and implemented CRUD operations with local SQLite storage.",
      "Developed streak calculations, multi-page navigation, and interactive activity charts."
    ],
    "status": "Academic project",
    "featured": false,
    "icon": "Activity",
    "githubUrl": "https://github.com/iCopterr/Wirtz-ballon-d-or-fitness-project"
  },
  {
    "id": "voice",
    "title": "Voice Authentication System",
    "category": "Python / Digital Signal Processing",
    "filter": "Python / Other",
    "shortDescription": "A command-line voice verification prototype that builds FFT-based voiceprints from recordings and compares them using cosine similarity.",
    "detailedDescription": "A university voice authentication prototype that registers and compares voice recordings using digital signal processing. Audio is preprocessed into overlapping, windowed frames, transformed into frequency-domain features, and summarized as a normalized voiceprint for similarity-based comparison. This is an experimental project, not a commercially validated biometric system.",
    "technologies": [
      "Python",
      "NumPy",
      "SciPy",
      "SoundDevice",
      "FFT",
      "Cosine Similarity"
    ],
    "features": [
      "Command-line interface for voice registration and authentication",
      "Audio recording and amplitude normalization",
      "Overlapping frame segmentation and Hamming windowing",
      "Voiceprint generation from frequency-domain audio features",
      "Cosine similarity comparison with a configurable authentication threshold",
      "Local storage of registered voiceprints"
    ],
    "technicalHighlights": [
      "Audio preprocessing pipeline: amplitude normalization, overlapping frames, and Hamming windows",
      "1,024-point Fast Fourier Transform for spectral feature extraction",
      "Averaged spectral magnitudes used to generate normalized voiceprints",
      "Cosine similarity between registered and newly recorded voiceprints",
      "Configurable threshold for authentication decisions",
      "Command-line registration / comparison workflow with local voiceprint persistence"
    ],
    "contributions": [
      "Developed the recording and preprocessing pipeline for the university voice authentication prototype.",
      "Implemented FFT-based voiceprint extraction and cosine similarity comparison.",
      "Built command-line registration / authentication actions and local voiceprint storage."
    ],
    "status": "Academic project",
    "featured": false,
    "icon": "AudioLines"
  }
]
