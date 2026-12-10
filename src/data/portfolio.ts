export const profile = {
  name: "Stefanie Aurelia Mercy Agahari",
  shortName: "Stefanie Agahari",
  role: "iOS Developer (Swift & SwiftUI) • Computer Vision & On-Device AI Enthusiast",
  availability:
    "Open to Software Engineer Roles (iOS • Software Engineering • Computer Vision)",
  valueProposition:
    "Informatics undergraduate at Universitas Ciputra Surabaya and iOS Developer alumna from Apple Developer Academy @ UC. I build thoughtful, user-centered iOS applications and explore how on-device machine learning and computer vision solve practical everyday problems.",
  email: "stefanie.agahari@gmail.com",
  github: "https://github.com/stefanieagahari",
  linkedin: "https://linkedin.com/in/stefanieagahari",
  resume: "/Stefanie Aurelia Mercy Agahari_CV.pdf",
  resumeFileName: "Stefanie Aurelia Mercy Agahari_CV.pdf",
  etudist: "https://apps.apple.com/app/etudist",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export const education = {
  institution: "Universitas Ciputra Surabaya",
  degree:
    "Bachelor of Informatics (Artificial Intelligence Concentration), Cohort 2023",
  location: "Surabaya, Indonesia",
} as const;

export type ExperienceItem = {
  role: string;
  organization: string;
  period?: string;
  highlights: readonly string[];
};

export const experience: readonly ExperienceItem[] = [
  {
    role: "iOS Developer",
    organization:
      "Apple Developer Academy @ Universitas Ciputra Surabaya (Cohort 2026)",
    period: "March 2026 – December 2026",
    highlights: [
      "Designed, developed, and shipped native iOS and iPadOS applications using Swift, SwiftUI, and Apple native frameworks within multidisciplinary product teams.",
      "Built on-device AI experiences integrating Apple Foundation Models, Create ML, Core ML, Vision, and Core Image, alongside audio-visual systems using AVFoundation and SpriteKit.",
    ],
  },
  {
    role: "Secretary-Treasurer (Sekretaris-Bendahara)",
    organization: "UC Choir, Universitas Ciputra Surabaya",
    period: "2025 – June 2026",
    highlights: [
      "Managed organizational budgeting, financial reporting, sponsorship proposals, licensing documentation, and event scheduling for university and competitive choir performances.",
    ],
  },
  {
    role: "Student Mentor",
    organization: "Leadership 101, Universitas Ciputra Surabaya",
    highlights: [
      "Mentored incoming freshmen in foundational leadership training and team collaboration activities.",
    ],
  },
];

export const projectCategories = [
  "iOS & Apple",
  "AI & Computer Vision",
  "Full-Stack & IoT",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export const projectFilters = ["All", ...projectCategories] as const;

export type ProjectFilter = (typeof projectFilters)[number];

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  featured?: boolean;
  /** When false, project stays in data but is hidden from Featured Works. */
  listed?: boolean;
  categories: readonly ProjectCategory[];
  tagline: string;
  contributions: readonly string[];
  stack: readonly string[];
  links?: readonly ProjectLink[];
  /** Optional path under /public once screenshots exist, e.g. /projects/etudist.png */
  image?: string;
};

export const projects: readonly Project[] = [
  {
    id: "pebble",
    title: "Pebble",
    categories: ["iOS & Apple"],
    tagline:
      "iOS task-chunking application that helps students break down large, complex assignments into smaller, actionable steps.",
    contributions: [
      "Designed and developed a native iOS experience for breaking overwhelming coursework into clear, sequential tasks students can complete with less friction.",
    ],
    stack: ["Swift", "SwiftUI", "SwiftData"],
  },
  {
    id: "read-at-214",
    title: "Read at 2:14 AM",
    categories: ["iOS & Apple"],
    tagline:
      "Interactive narrative thriller structured as a real-time chat experience, blending on-device generative dialogue with atmospheric sound design and SpriteKit visual effects.",
    contributions: [
      "Engineered prompt constraints and narrative state handling for on-device Apple Foundation Models, paired with spatial audio playback (AVFoundation) and visual/haptic effects (SpriteKit).",
    ],
    stack: [
      "Swift",
      "SwiftUI",
      "Apple Foundation Models",
      "AVFoundation",
      "SpriteKit",
    ],
  },
  {
    id: "cangkruk",
    title: "Cangkruk",
    categories: ["iOS & Apple"],
    tagline:
      "Offline-capable iOS training application combining barista Standard Operating Procedure (SOP) drills with dynamic customer roleplay powered by on-device Apple Foundation Models.",
    contributions: [
      "Integrated on-device Apple Foundation Models for dynamic customer simulation, built real-time Speech-to-Text and Text-to-Speech practice flows, and structured SOP learning modules with SwiftData.",
    ],
    stack: [
      "Swift",
      "SwiftUI",
      "Apple Foundation Models",
      "AVFoundation",
      "Speech",
      "SwiftData",
    ],
  },
  {
    id: "road-crack-detector",
    title: "Road Crack Detection",
    categories: ["iOS & Apple", "AI & Computer Vision"],
    tagline:
      "On-device iOS application that analyzes road crack imagery natively using Vision and Core Image, migrated from a server-dependent detection pipeline.",
    contributions: [
      "Built the initial image-processing and severity-scoring backend with OpenCV and FastAPI, then re-engineered the vision pipeline natively on iOS using Vision, Core Image, and Core Graphics for real-time on-device inference.",
    ],
    stack: [
      "SwiftUI",
      "Vision",
      "Core Image",
      "Core Graphics",
      "Python",
      "OpenCV",
      "FastAPI",
    ],
  },
  {
    id: "etudist",
    title: "Etudist",
    featured: true,
    categories: ["iOS & Apple"],
    tagline:
      "iPadOS practice companion for classical pianists that verifies sheet-music uploads with Create ML / Core ML, analyzes MusicXML and PDF scores for recurring patterns, and guides structured practice—published on the App Store.",
    contributions: [
      "Architected offline-first local storage with SwiftData, trained score-validation classifiers using Create ML and Vision, implemented PDF/image sheet rendering with PDFKit, and configured CI/CD pipelines on Xcode Cloud.",
    ],
    stack: [
      "Swift",
      "SwiftUI",
      "SwiftData",
      "Core ML",
      "Vision",
      "PDFKit",
      "MusicXML",
      "Xcode Cloud",
    ],
    links: [{ label: "App Store", href: profile.etudist }],
  },
  {
    id: "dough-re-mi",
    title: "Dough Re-Mi",
    categories: ["Full-Stack & IoT"],
    tagline:
      "Customizable cookie ordering web platform that lets buyers personalize cookie appearance by selecting flavors, toppings, and order quantities.",
    contributions: [
      "Built a buyer-facing ordering experience for personalizing cookies (flavors, toppings, quantities) as a university coursework project.",
    ],
    stack: ["JavaScript", "HTML5", "CSS3", "Laravel", "PHP", "MySQL"],
  },
  {
    id: "smart-box-tracking",
    title: "Smart Box Tracking",
    listed: false,
    categories: ["Full-Stack & IoT"],
    tagline:
      "Real-time thermal monitoring system for food delivery with predictive temperature anomaly classification.",
    contributions: [
      "Built IoT telemetry ingestion from ESP32 and BME280 sensors to Firebase Realtime Database, developed a Laravel monitoring dashboard, and trained a Python K-NN thermal status classifier.",
    ],
    stack: [
      "ESP32",
      "Python",
      "Scikit-learn",
      "Firebase",
      "Laravel",
      "PHP",
      "MySQL",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/stefanieagahari/smartboxtracking",
      },
    ],
  },
];

export const skillGroups = [
  {
    title: "iOS & Apple Ecosystem",
    skills: [
      "Swift",
      "SwiftUI",
      "SwiftData",
      "Apple Foundation Models",
      "Core ML",
      "Vision",
      "Core Image",
      "AVFoundation",
      "SpriteKit",
      "PDFKit",
      "Xcode Cloud",
      "TestFlight",
    ],
  },
  {
    title: "AI, Data & Computer Vision",
    skills: [
      "Python",
      "PyTorch",
      "OpenCV",
      "Scikit-learn",
      "MediaPipe",
      "Pandas",
      "NumPy",
    ],
  },
  {
    title: "Web & Backend",
    skills: [
      "Laravel",
      "PHP",
      "FastAPI",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Databases & Tools",
    skills: [
      "MySQL",
      "PostgreSQL",
      "Firebase",
      "Git",
      "GitHub",
      "Figma",
      "Jira",
    ],
  },
] as const;

export function projectMonogram(title: string) {
  const words = title
    .replace(/[^A-Za-z0-9 ]/g, "")
    .split(" ")
    .filter(
      (word) =>
        word.length > 0 && word.toLowerCase() !== "at" && !/^\d+$/.test(word),
    );

  if (words.length === 0) {
    return "SA";
  }

  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }

  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}
