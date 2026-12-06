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
  resume: "/cv.pdf",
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
      "Designed, engineered, and shipped multiple native iOS and iPadOS applications using Swift, SwiftUI, SwiftData, Vision, Core ML, and Apple Foundation Models within Challenge-Based Learning (CBL) sprints.",
      "Collaborated in cross-functional product teams from user research and Human Interface Guidelines (HIG) prototyping to TestFlight distribution, CI/CD via Xcode Cloud, and App Store release.",
    ],
  },
  {
    role: "IT Intern",
    organization: "JW Marriott Hotel Surabaya",
    period: "June 2026 – December 2026",
    highlights: [
      "Maintained internal and guest-facing web systems and provided operational IT system support across hotel departments.",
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
    id: "etudist",
    title: "Etudist",
    featured: true,
    categories: ["iOS & Apple"],
    tagline:
      "Classical piano practice assistant for iPadOS that analyzes PDF and MusicXML sheet music by technical patterns and recommends targeted études.",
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
    id: "cangkruk",
    title: "Cangkruk",
    categories: ["iOS & Apple"],
    tagline:
      "Offline barista onboarding and customer roleplay trainer powered by on-device generative AI and speech recognition.",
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
    id: "read-at-214",
    title: "Read at 2:14 AM",
    categories: ["iOS & Apple"],
    tagline:
      "Interactive psychological horror chat thriller featuring adaptive on-device AI dialogue, spatial voice notes, and haptic glitch effects.",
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
    id: "road-crack-detector",
    title: "Road Crack Detector",
    categories: ["iOS & Apple", "AI & Computer Vision"],
    tagline:
      "Automated asphalt road crack detection and severity-scoring pipeline, refactored from a Python/OpenCV service into a native iOS app.",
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
    id: "facial-micro-expression",
    title: "Facial Micro-Expression Detection (Undergraduate Thesis)",
    categories: ["AI & Computer Vision"],
    tagline:
      "Webcam-based facial micro-expression recognition comparing STSTNet, Eulerian Video Magnification (EVM), and Micro-Attention Graph ST-GCN (MAG-STGCN).",
    contributions: [
      "Implemented facial landmark extraction with MediaPipe Face Mesh, computed TV-L1 optical flow features, and benchmarked spatiotemporal graph convolutional architectures across SMIC-HS, SMIC-E-HS, and MMEW datasets.",
    ],
    stack: ["Python", "PyTorch", "OpenCV", "MediaPipe", "NumPy", "Scikit-learn"],
  },
  {
    id: "smart-box-tracking",
    title: "Smart Box Tracking",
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
