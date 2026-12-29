// Edit profile for identity, links and intro segments. Intro tech keys refer to techRows.
// Edit projects and apps using their asset slugs, and experience for role cards.
export type Tech = { key: string; label: string };
export type Project = {
  slug: string;
  title: string;
  description: string;
  period: string;
  about: string[];
  features: string[];
  screenshots?: string[];
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
};
export type App = {
  slug: string;
  name: string;
  description: string;
  category: string;
  brandColor: string;
  platform: string;
  tech: string[];
  icon?: string;
  screenshots?: string[];
  tagline?: string;
  detail?: {
    overview?: string;
    role?: { short: string; text: string };
    audience?: string[];
    audienceDescriptions?: Record<string, string>;
    facts?: { value: string; label: string }[];
    features?: { icon: string; title: string; text: string }[];
    engineering?: string[];
    featuredTech?: string[];
    techGroups?: { label: string; items: string[] }[];
  };
  about?: string[];
  features?: string[];
  playStoreUrl?: string;
  visible?: boolean;
  rating?: string;
  downloads?: string;
};
export type ExperienceItem = {
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  current?: boolean;
  description: string;
  bullets: string[];
  metrics: string[];
  plainEnglish: string;
  tags: string[];
};
export const profile = {
  handle: "@kartika",
  name: "Kartika Kannojiya",
  title: "Software Engineer",
  avatar: "/profile.jpg",
  taglinePhrases: [
    "Full Stack Software Engineer",
    "React Native Engineer",
    "Backend Engineer",
  ],
  taglineContinuation: "building apps and the systems behind them.",
  intro: [
    { text: "I build mobile and web products with " },
    { tech: "React Native" },
    { text: ", " },
    { tech: "Next.js" },
    { text: " and " },
    { tech: "postgresql" },
    { text: ", connecting clean interfaces with reliable APIs. Three of my apps are live on Google Play." },
  ] as { text?: string; tech?: string }[],
  location: "Remote",
  aboutMe: [
    "I'm a Full Stack Software Engineer with 1.5 years of experience building production web, mobile, and backend systems with TypeScript, React, Next.js, React Native, Python, and Go.",
    "At Pingmedia, I build and ship mobile and web products: a cloud storage platform I built on my own, the full frontend of an agricultural platform, and a restaurant operations app with Bluetooth receipt printing. Before that, at LiaPlus AI, I built backend services for a multi-tenant AI platform, including OAuth, Stripe payments, Amazon SES email, and an OpenAI-powered prompt endpoint.",
    "I enjoy taking a product from idea to a live app, and fixing the real-world problems that show up after launch, like slow printing, keyboard bugs, and layouts that break on certain screens.",
  ],
  email: "kartikakannojiya28@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/1Gvng3uDCt9ILRfvHVV2I-3xc2tCt09GY/view?usp=sharing",
  contactDescription:
    "I'm always open to discussing new projects, creative ideas, and software engineering opportunities. Feel free to send a message and start a conversation.",
  socials: {
    github: "https://github.com/kartika-k",
    // x: "",
    linkedin: "https://linkedin.com/in/kartika-k2810",
    // leetcode: "",
  },
};
export const techRows: Tech[][] = [
  [
    { key: "react", label: "React" },
    { key: "nextdotjs", label: "Next.js" },
    { key: "typescript", label: "TypeScript" },
    { key: "javascript", label: "JavaScript" },
    { key: "tailwindcss", label: "Tailwind CSS" },
    { key: "react", label: "React Native" },
  ],
  [
    { key: "nodedotjs", label: "Node.js" },
    { key: "python", label: "Python" },
    { key: "go", label: "Go" },
    { key: "postgresql", label: "PostgreSQL" },
    { key: "mongodb", label: "MongoDB" },
    { key: "fastapi", label: "FastAPI" },
  ],
  [
    { key: "git", label: "Git" },
    { key: "docker", label: "Docker" },
    { key: "vercel", label: "Vercel" },
    { key: "grpc", label: "gRPC" },
    { key: "prisma", label: "Prisma" },
  ],
];
export const projects: Project[] = [
  {
    slug: "rank-predictor",
    title: "Student Rank Predictor",
    period: "Oct 2024",
    description:
      "A machine learning web app that estimates NEET rank from quiz performance and visualizes academic progress.",
    about: [
      "The application analyzes quiz scores, accuracy and performance history to estimate a student's NEET rank with a Random Forest model. It presents performance trends, subject-level weak areas and improvement insights through charts.",
      "A Next.js and TypeScript frontend communicates with a Flask REST API that serves predictions from the scikit-learn model.",
    ],
    features: [
      "NEET rank estimates based on quiz and historical performance data",
      "Performance trend charts and data visualizations",
      "Insights into weak subject areas and improvement trends",
      "Peer performance comparison",
      "Flask prediction API backed by a scikit-learn Random Forest model",
    ],
    screenshots: ["/projects/rank-predictor/1.png"],
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "Flask",
      "scikit-learn",
      "Pandas",
      "NumPy",
    ],
    liveUrl: "https://student-rank-predictor-kartika-k.vercel.app/",
    githubUrl: "https://github.com/kartika-k/Student-Rank-Predictor",
  },
  {
    slug: "task-manager",
    title: "TaskFlow",
    period: "Feb 2026",
    description:
      "A project and task management app with priorities, due dates, filtering and activity tracking.",
    about: [
      "TaskFlow helps users organize projects and tasks, track status and priority, and review activity at both project and workspace level. It uses Next.js, TypeScript, Prisma and PostgreSQL.",
      "The app includes email OTP password reset and role-based access with EDITOR and READ_ONLY roles. It supports pagination for task lists and activity feeds.",
    ],
    features: [
      "User registration and login with OTP-based password reset",
      "Project and task management, including status, priority and due dates",
      "Task search, filtering, sorting and pagination",
      "Per-project logs and a global activity feed",
      "EDITOR and READ_ONLY role-based access",
    ],
    screenshots: [
      "/projects/task-manager/1.png",
      "/projects/task-manager/2.png",
      "/projects/task-manager/3.png",
      "/projects/task-manager/4.png",
      "/projects/task-manager/5.png",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "Nodemailer",
    ],
    liveUrl: "https://task-management-app-e7yf.vercel.app/",
    githubUrl: "https://github.com/kartika-k/Task_management_app",
  },
  {
    slug: "catchup",
    title: "CatchUP — Real-Time Chat",
    period: "2024",
    description:
      "A responsive MERN chat app for private conversations and room-based group messaging.",
    about: [
      "CatchUP combines REST APIs with persistent Socket.IO connections to support real-time one-to-one chats and group rooms.",
      "JWT-based authentication protects chat features. The interface supports user presence updates, message notifications, emojis, and light and dark themes.",
    ],
    features: [
      "Private one-to-one conversations and group chat rooms",
      "Real-time messages, presence updates and notifications",
      "Create and leave chat groups",
      "JWT authentication and persistent chat history",
      "Responsive UI with light and dark themes and emoji support",
    ],
    tech: ["MongoDB", "Express.js", "React", "Node.js", "Socket.IO", "JWT", "styled-components"],
    githubUrl: "https://github.com/kartika-k/MERN_Real_Time_Chat_App",
  },
  {
    slug: "studymate",
    title: "StudyMate — Ed-tech Platform",
    period: "2024",
    description:
      "A cloud-based learning platform for instructors to publish courses and learners to access educational content.",
    about: [
      "StudyMate connects instructors and learners with course creation, management and enrollment workflows. Instructors can upload video lectures, manage courses and track enrollments; learners can browse, purchase and access courses.",
      "Role-based access control separates permissions for admins, instructors and learners.",
    ],
    features: [
      "Course creation and management for instructors",
      "Cloudinary-hosted video lectures",
      "Course browsing, enrollment and access for learners",
      "Razorpay course payments",
      "Role-based permissions for admins, instructors and learners",
    ],
    screenshots: [
      "/projects/studymate/1.png",
      "/projects/studymate/2.png",
      "/projects/studymate/3.png",
    ],
    tech: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Cloudinary",
      "Razorpay",
    ],
    githubUrl: "https://github.com/kartika-k/RBAC_Ed-tech_platform_StudyMate",
  },
];
const B2_STORAGE_PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=REPLACE_WITH_B2_STORAGE_PACKAGE_NAME";
export const apps: App[] = [
  {
    slug: "agrit",
    icon: "/apps/agrit/icon.png",
    screenshots: ["/apps/agrit/screen-1.jpg", "/apps/agrit/screen-2.jpg", "/apps/agrit/screen-3.jpg", "/apps/agrit/screen-4.jpg"],
    name: "Agrit Farmer",
    description: "A mobile platform for crop management, financial tracking and agricultural marketplace workflows.",
    category: "Agriculture",
    brandColor: "#63A55C",
    platform: "Android",
    tech: ["React Native", "TypeScript", "TanStack Query", "Axios"],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.agrit.app",
    detail: {
      overview: "An Android application that brings farm operations, financial tracking, agricultural commerce and community content into one platform for farmers and related roles.",
      role: {
        short: "Frontend Developer",
        text: "Independently developed the complete React Native frontend, building 40+ screens, reusable components, REST API integrations and authentication workflows, with a focus on usability, cross-device compatibility and performance.",
      },
      audience: ["Farmers", "Progressive farmers", "Customers", "Kisan Mitra"],
      facts: [
        { value: "40+", label: "screens" },
        { value: "4", label: "user roles" },
        { value: "2", label: "languages" },
      ],
      features: [
        { icon: "Sprout", title: "Farm management", text: "Fields, crop lifecycles, seasons, irrigation, soil details and harvest records." },
        { icon: "LayoutDashboard", title: "Farm dashboard", text: "Weather, crop progress, harvest countdowns, financial summaries and advisories." },
        { icon: "BookOpen", title: "Financial ledger", text: "Income and expenses with payment modes, statuses, linked records and reports." },
        { icon: "Store", title: "Marketplace", text: "Discovery, categories, reviews, wishlist, cart, coupons, checkout and order tracking." },
        { icon: "Users", title: "Kisan Mitra collaboration", text: "Access requests, approvals, assignment history and role-specific dashboards." },
        { icon: "Newspaper", title: "Community", text: "Articles, blogs, video tutorials, market trends, likes and bookmarks." },
        { icon: "MapPin", title: "Location and weather", text: "Address search, current location, delivery address selection and local weather." },
        { icon: "Languages", title: "Localization & Notifications", text: "English and Hindi language support, along with verification, password recovery and push notifications." },
      ],
      engineering: [
        "Typed service layer using Axios, with server state handled by TanStack Query.",
        "Reusable components styled with NativeWind.",
        "Forms validated with React Hook Form and Zod.",
        "English/Hindi localization with i18next and network-status handling.",
      ],
      techGroups: [
        { label: "Core", items: ["React Native", "Expo", "TypeScript"] },
        { label: "Data and forms", items: ["TanStack Query", "Axios", "React Hook Form", "Zod"] },
        { label: "UI and navigation", items: ["React Navigation", "NativeWind", "React Native Maps"] },
        { label: "Platform", items: ["i18next", "Expo Notifications", "EAS Build"] },
      ],
      featuredTech: ["React Native", "Expo", "TypeScript", "TanStack Query", "Axios", "Zod", "NativeWind"],
    },
  },
  {
    slug: "agrit-b2b",
    icon: "/apps/agrit-b2b/icon.png",
    screenshots: ["/apps/agrit-b2b/screen-1.jpg", "/apps/agrit-b2b/screen-2.jpg", "/apps/agrit-b2b/screen-3.jpg"],
    name: "Agrit B2B Trader",
    tagline: "Agricultural Marketplace · Android App",
    description: "A mobile marketplace application for trading, product discovery, checkout and order tracking.",
    category: "B2B marketplace",
    brandColor: "#287B67",
    platform: "Android",
    tech: ["React Native", "Expo", "TypeScript", "NativeWind"],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.agrit.vendor",
    detail: {
      overview: "Agrit is a B2B agricultural marketplace connecting crop traders and vendors. The app supports crop discovery, listing creation, price negotiation, offer management, vendor onboarding, and inventory operations through role-based mobile experiences.",
      role: { short: "Frontend Developer", text: "Independently developed the React Native frontend for crop traders and vendors, implementing marketplace workflows, REST API integrations, reusable components, role-based navigation and responsive mobile interfaces." },
      audience: ["Crop Traders", "Agricultural Vendors"],
      audienceDescriptions: {
        "Crop Traders": "Discover crop listings, publish offers, and manage trading activity.",
        "Agricultural Vendors": "Manage products, inventory, company profiles, and verification documents.",
      },
      features: [
        { icon: "Store", title: "Crop Marketplace", text: "Browse agricultural listings with filters for crop varieties, locations, pricing, and quality parameters." },
        { icon: "ClipboardList", title: "Crop Listing Management", text: "Create and manage listings with quantity, price ranges, station details, and crop quality metrics." },
        { icon: "Handshake", title: "Offer Management", text: "Submit buyer offers, review incoming bids, and track acceptance or rejection." },
        { icon: "ChartNoAxesCombined", title: "Trade & Offer Tracking", text: "View listing status, submitted offers, and accepted deals in dedicated screens." },
        { icon: "UserCheck", title: "Vendor Onboarding", text: "Complete company profiles, submit KYC documents, and track verification status." },
        { icon: "Package", title: "Product & Inventory", text: "Create and edit products, monitor stock availability, and update inventory levels." },
        { icon: "LayoutDashboard", title: "Vendor Dashboard", text: "Monitor inventory summaries, product status, and date-filtered marketplace metrics." },
        { icon: "Bell", title: "Notifications", text: "Receive trading and verification updates with navigation to relevant app screens." },
      ],
      engineering: [
        "Role-based navigation with separate vendor and crop trader experiences and shared application state.",
        "REST API integration for marketplace, listing, offer, profile, inventory, and notification workflows.",
        "Reusable TypeScript and React Native forms, cards, selection controls, status indicators, and modals.",
        "English and Hindi interfaces with localized dates and translated application messages.",
      ],
      techGroups: [
        { label: "Mobile Development", items: ["React Native", "Expo"] },
        { label: "Language & Framework", items: ["TypeScript", "React"] },
        { label: "Styling & UI", items: ["NativeWind", "Tailwind CSS", "Expo Vector Icons"] },
        { label: "State & Storage", items: ["React Hooks", "Context API", "AsyncStorage"] },
        { label: "Backend Communication", items: ["REST APIs"] },
        { label: "Mobile Integrations", items: ["Expo Notifications", "Document Picker", "Image Picker"] },
        { label: "Localization", items: ["Custom i18n", "English", "Hindi"] },
      ],
      featuredTech: ["React Native", "Expo", "TypeScript", "React", "NativeWind", "AsyncStorage"],
    },
  },
  {
    slug: "restaurant-staff",
    name: "SAR Staff",
    tagline: "Restaurant Operations Mobile App",
    description: "A role-based restaurant operations app for POS ordering, kitchen workflows and delivery management.",
    category: "Restaurant POS",
    brandColor: "#D4773F",
    platform: "Android",
      tech: ["React Native", "Expo", "TypeScript", "TanStack Query", "Expo Router", "Zod"],
    icon: "/apps/restaurant-staff/icon.jpeg",
    screenshots: ["/apps/restaurant-staff/screen-1.jpg", "/apps/restaurant-staff/screen-2.jpg", "/apps/restaurant-staff/screen-3.jpg"],
    detail: {
      overview: "SAR Staff is a mobile application for managing restaurant operations across kitchen managers, kitchen staff, and delivery partners. It brings POS ordering, kitchen workflows, menu management, delivery coordination, and billing into one role-based interface.",
      role: { short: "Frontend Developer", text: "Independently developed the complete React Native frontend, including POS ordering, kitchen operations, order management, delivery workflows, reusable components, REST API integrations and Bluetooth thermal printing functionality." },
      audience: ["Kitchen Managers", "Kitchen Staff", "Delivery Partners"],
      features: [
        { icon: "LayoutDashboard", title: "Role-Based Dashboards", text: "Dedicated dashboards with operational metrics, kitchen availability, and delivery summaries for each staff role." },
        { icon: "ShoppingCart", title: "Manual Order POS", text: "Create phone and walk-in orders with customer details, location selection, menu search, category filters, and cart calculations." },
        { icon: "ClipboardList", title: "Kitchen Order Management", text: "Manage orders through acceptance, preparation, and readiness with expandable cards and visual progress indicators." },
        { icon: "Utensils", title: "Menu Management", text: "Manage food categories, item descriptions, pricing, images, availability, and display order." },
        { icon: "Truck", title: "Delivery Coordination", text: "Assign delivery partners, track pickups and deliveries, manage availability, and report delivery issues." },
        { icon: "Receipt", title: "Billing & Payments", text: "Preview and share bills, display UPI payment QR codes, record collections, and apply billing adjustments." },
        { icon: "Printer", title: "Bluetooth Receipt Printing", text: "Configure thermal printers, manage connections, preview receipts, and print bills from Android devices." },
        { icon: "Bell", title: "Order Notifications", text: "Handle incoming order notifications with push registration, audible alerts, and automatic order refresh." },
      ],
      engineering: [
        "Role-aware architecture with navigation and permission-based controls for three staff roles.",
        "TanStack Query for API caching, polling, mutations, and data synchronization.",
        "Shared components, responsive layouts, theme support, and dark mode.",
        "Native integrations for Bluetooth printing, push notifications, audio playback, and device storage.",
        "Optimized Bluetooth ESC/POS receipt generation and printing workflows to resolve printing delays, with bill previews and UPI QR support."
      ],
      techGroups: [
        { label: "Mobile Development", items: ["React Native", "Expo", "TypeScript"] },
        { label: "Navigation", items: ["Expo Router"] },
        { label: "State Management", items: ["TanStack Query", "React Hooks"] },
        { label: "API Integration", items: ["REST APIs", "Fetch"] },
        { label: "Validation", items: ["Zod"] },
        { label: "Authentication", items: ["Better Auth", "Expo SecureStore"] },
        { label: "Native Features", items: ["Expo Notifications", "Expo Audio", "Bluetooth Thermal Printing"] },
        { label: "UI", items: ["React Native Components", "Lucide Icons", "React Native SVG"] },
      ],
      featuredTech: ["React Native", "Expo", "TypeScript", "TanStack Query", "Zod", "Expo Router"],
    },
  },
  {
    slug: "b2-storage",
    icon: "/apps/b2-storage/logo-b2.png",
    screenshots: ["/apps/b2-storage/screen-1.jpg", "/apps/b2-storage/screen-2.jpg", "/apps/b2-storage/screen-3.jpg"],
    name: "B2 Storage",
      description: "A web and Android cloud storage platform for browsing, uploading, organizing and sharing files on Backblaze B2, with role-based access and expiring share links.",
    category: "Cloud storage",
    brandColor: "#E21E29",
    platform: "Android",
      tech: ["React Native", "Next.js", "Node.js", "Backblaze B2", "Expo", "TypeScript", "Expo Router"],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.pingmedia.b2app&hl=en",
    detail: {
      overview: "B2 Storage is a cloud storage Android application built using React Native and Expo, backed by Backblaze B2. It allows users to securely browse, upload, organize, share, and download files through a clean mobile interface. The app includes JWT authentication, role-based access control, parallel multipart uploads with automatic retries, and expiring share links.",
      role: { short: "Full Stack Developer", text: "Independently developed the complete Android application and APIs, including authentication, role-based access, file and folder management, parallel multipart uploads with retries, expiring share links, and Android build configuration." },
      audience: ["Teams", "Individuals"],
      features: [
        { icon: "LogIn", title: "Authentication", text: "Secure sign-in with persistent sessions and automatic handling of expired authentication." },
        { icon: "FolderOpen", title: "File Browser", text: "Browse cloud files and folders with hierarchical navigation and file details." },
        { icon: "Upload", title: "File Uploads", text: "Select local documents and track upload progress directly from the app." },
        { icon: "FolderPlus", title: "Folder Management", text: "Create, rename, and organize folders within the storage hierarchy." },
        { icon: "FilePenLine", title: "File Operations", text: "Rename and delete files through integrated management controls." },
        { icon: "Share2", title: "Link Sharing", text: "Generate shareable links for stored files." },
        { icon: "Download", title: "Downloads", text: "Download files and access downloaded items from a dedicated screen." },
        { icon: "SunMoon", title: "Theme Switching", text: "Switch between light and dark themes with persistent preferences." },
      ],
      engineering: [
        "Implemented parallel multipart uploads to Backblaze B2 with automatic retries for reliable large-file uploads.",
        "Integrated JWT authentication and role-based access control to secure application access.",
        "Implemented expiring share links for controlled file sharing.",
        "Modular React Native architecture with reusable components, custom hooks, and shared context providers.",
        "REST APIs integrated through Axios with centralized request handling, authentication headers, and error normalization.",
        "Session restoration and authentication-aware navigation using Expo Router and AsyncStorage.",
        "Android APK/AAB builds configured through EAS with environment-based API configuration.",
      ],
      techGroups: [
        { label: "Mobile", items: ["React Native", "Expo", "TypeScript"] },
        { label: "Backend", items: ["Next.js API Routes"] },
        { label: "Storage", items: ["Backblaze B2 (S3-compatible)"] },
        // { label: "Language", items: ["TypeScript", "JavaScript"] },
        { label: "Navigation", items: ["Expo Router", "React Navigation"] },
        { label: "Styling", items: ["NativeWind", "Tailwind CSS"] },
        { label: "API Integration", items: ["Axios", "REST APIs"] },
        { label: "Local Storage", items: ["AsyncStorage", "Expo FileSystem"] },
        { label: "Native Features", items: ["Expo Document Picker", "Expo Clipboard"] },
        { label: "Build & Deployment", items: ["EAS Build", "Android APK/AAB"] },
      ],
      featuredTech: ["React Native", "Expo", "TypeScript","NativeWind", "Next.js API Routes","Backblaze B2","JWT"],
    },
  },
];
export const experience: ExperienceItem[] = [
  {
    role: "Full Stack Developer (SDE-1)",
    company: "Pingmedia",
    location: "Remote",
    period: "Mar 2026 — Present",
    current: true,
    description:
      "Independently developed the frontend for the Agrit ecosystem across React Native mobile products and a Next.js admin/vendor panel. Implemented marketplace and trading workflows, and delivered role-based restaurant and full-stack cloud storage products.",
    bullets: [
      "Built the Agrit frontend across React Native mobile products and a Next.js Admin & Vendor Panel, with Farmer and B2B apps live on Google Play.",
      "Implemented crop management, financial tracking, vendor onboarding, KYC, inventory, product listings, checkout and order tracking; integrated APIs, authentication, English/Hindi localization and push notifications.",
      "Developed a role-based restaurant staff app for POS ordering, kitchen operations, order management and delivery workflows.",
      "Integrated Bluetooth ESC/POS printing with bill previews and UPI QR support, and improved receipt generation while addressing responsive and device-specific UI issues.",
      "Built B2 Storage as a full-stack cloud platform with Backblaze B2/S3-compatible storage, JWT authentication, multi-tenant access control, multipart uploads, retries and expiring share links.",
    ],
    metrics: [],
    plainEnglish:
      "I owned the user-facing work for several live mobile and web products, from agricultural tools to restaurant operations and cloud storage.",
    tags: ["React Native", "Expo", "Next.js", "Node.js", "TanStack Query", "Backblaze B2"],
  },
  {
    role: "Software Development Engineer",
    company: "LiaPlus AI",
    location: "Delhi, India",
    period: "Jun 2025 — Jan 2026",
    description:
      "Built Python, Go, FastAPI and gRPC services for a multi-tenant AI platform, increasing request throughput by 35% and reducing latency. Integrated Stripe and Amazon SES and optimized 45+ PostgreSQL tables for 30% faster query execution.",
    bullets: [
      "Built Python, Go, FastAPI and gRPC services for a multi-tenant AI platform, with workflow-node validation that catches invalid states before execution.",
      "Contributed dashboard features using Next.js and Zustand and integrated them with backend APIs.",
      "Integrated the OpenAI API into a prompt-generation endpoint powering AI assistants.",
      "Implemented OAuth authentication for the dashboard backend",
      "Integrated Amazon SES and Stripe, and optimized PostgreSQL across 45+ tables for faster query execution.",
    ],
    metrics: ["35%", "30%"],
    plainEnglish:
      "I helped the AI platform handle more requests, made database queries faster and contributed to its dashboard.",
    tags: ["Python", "Go", "FastAPI", "gRPC", "Next.js", "Zustand", "PostgreSQL"],
  },
  {
    role: "Research Intern",
    company: "Indian Institute of Remote Sensing · ISRO",
    location: "Dehradun, India",
    period: "Feb 2025 — May 2025",
    description:
      "Developed an ML-based satellite image classification system in Python, reducing manual processing time by 50%. Processed multi-band imagery with GDAL and QGIS and built a GUI to automate classification workflows.",
    bullets: [
      "Developed a Python machine-learning system for satellite image classification, reducing manual processing time.",
      "Processed multi-band imagery with GDAL and QGIS and built a GUI to automate classification workflows.",
    ],
    metrics: ["50%"],
    plainEnglish:
      "I automated part of the satellite-image classification process so the research team spent less time doing it manually.",
    tags: ["Python", "GDAL", "QGIS", "Machine Learning"],
  },
];
export const education = [
  {
    degree: "B.Tech, Mathematics and Computing",
    institute: "Madhav Institute of Technology and Science",
    location: "Gwalior, India",
    period: "Jul 2021 - Jun 2025",
    cgpa: "8.61",
  },
];
export const certifications: {
  title: string;
  date: string;
  certificateUrl?: string;
  secondary?: boolean;
  kind?: "elite" | "silver" | "cert";
}[] = [
  {
    title: "NPTEL Elite + Silver Medal, Edge Computing",
    date: "Mar 2025",
    kind: "silver",
    certificateUrl: "https://drive.google.com/file/d/1RTjmMcju0onGikIlySRK2gZQumi8P5nF/view",
  },
  {
    title: "NPTEL Elite Medal, Cloud Computing",
    date: "Dec 2024",
    kind: "elite",
    certificateUrl:
      "https://drive.google.com/file/d/1NA7NHiobxmbWWuqR3cF5ncoZi7n4c3WR/view",
  },
  {
    title: "Certified MERN Stack Developer",
    date: "Nov 2024",
    kind: "cert",
    certificateUrl: "https://drive.google.com/file/d/1PKwYYyhUB4kh5GjcxlrXYUK1ULIAUuDK/view",
  },
];
