import {
  Box,
  Brain,
  Code2,
  Database,
  FileCode2,
  FileType2,
  GitBranch,
  Image as ImageIcon,
  Layout,
  Layers,
  Music,
  Palette,
  Server,
  Smartphone,
  Sparkles,
  Table2,
  Terminal,
  Workflow,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { className?: string };

function BrandSwift(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M17.53 14.48c-.78 1.02-2.12 2.22-3.9 3.32 2.68-.14 4.62-1.1 5.58-1.92a8.8 8.8 0 0 1-1.68-1.4Zm-1.05-1.48c.5-.66.9-1.3 1.2-1.84-.06 1.18-.4 2.5-1.2 3.82 1.72-1.3 2.86-2.8 3.36-4.12-1 .82-2.14 1.58-3.36 2.14Zm-9.9 5.2c1.66.9 4.06 1.66 6.78 1.66 1.74 0 3.34-.32 4.66-.84-2.58-.52-5.46-2.08-7.74-4.2-1.44-1.34-2.58-2.76-3.34-4.04-.1 2.34.14 5.02-.36 7.42Zm.86-9.1C8.7 7.1 11 5.4 13.5 4.46c-2.3 1.58-4.06 3.7-5.08 5.74 1.66-1.08 3.56-2.04 5.58-2.78-2.36 1.56-4.16 3.5-5.28 5.4 1.16-.58 2.42-1.08 3.74-1.46-1.66 1.42-2.92 2.94-3.72 4.36.98-.44 2.02-.8 3.1-1.08-1.62 1.96-2.56 3.88-2.9 5.4 2.36-2.18 5.58-4.4 9.12-5.9-.08-.06-.16-.12-.24-.18-3.56 1.22-6.6 2.9-8.7 4.7.48-1.58 1.42-3.36 2.92-5.2-1.34.42-2.56.96-3.62 1.58.78-1.48 2-3.06 3.64-4.52-1.56.5-2.98 1.14-4.18 1.9.9-1.6 2.36-3.2 4.24-4.66C7.06 6.44 5.7 8.3 5.12 9.98c.9-.5 1.86-.94 2.86-1.3-1.4 1.68-2.28 3.36-2.72 4.88.86-.52 1.8-.96 2.8-1.32-.92 1.5-1.42 2.92-1.56 4.16 1.18-1.48 3.12-3.08 5.56-4.5-.22-.12-.44-.24-.66-.36-2.48 1.24-4.42 2.68-5.7 4.12.22-1.26.78-2.7 1.74-4.24-1.12.4-2.14.9-3.02 1.48.56-1.42 1.58-2.94 3-4.38Z" />
    </svg>
  );
}

function BrandPython(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2C7.8 2 7.5 3.9 7.5 3.9l.01 2.6h4.6v.8H5.4S2 7.1 2 11.9s2.9 4.8 2.9 4.8h1.8v-2.3s-.1-2.7 2.7-2.7h4.7s2.6.04 2.6-2.5V3.9S17.3 2 12 2Zm-2.3 1.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8ZM16.3 9.3v2.4s.1 2.7-2.7 2.7H8.9s-2.6-.1-2.6 2.5v3.2S6.7 22 12 22c4.2 0 4.5-1.9 4.5-1.9l-.01-2.5H11.9v-.8h6.7S22 16.9 22 12.1s-2.9-4.8-2.9-4.8h-2.8Zm-2 10.4a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z" />
    </svg>
  );
}

function BrandGitHub(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function BrandFirebase(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M5.3 18.4 7.4 2.8c.08-.55.8-.72 1.1-.25l2.7 4.9-5.9 11ZM14.1 8.2l-1.7-3.3c-.24-.46-.9-.4-1.04.1L5.3 21.5c-.12.42.34.76.71.52l12.6-8.2c.4-.26.32-.86-.1-1L14.1 8.2Zm.5-.7 2.8 2.1L13.6 2.6c-.25-.5-.95-.35-1 .22l.2 3.1 1.8 1.58Z" />
    </svg>
  );
}

function BrandFigma(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M8.5 2A3.5 3.5 0 0 0 5 5.5 3.5 3.5 0 0 0 8.5 9H12V2H8.5Zm0 7A3.5 3.5 0 0 0 5 12.5 3.5 3.5 0 0 0 8.5 16H12V9H8.5Zm0 7A3.5 3.5 0 1 0 12 19.5V16H8.5ZM12 9h3.5A3.5 3.5 0 1 0 12 5.5V9Zm3.5 0A3.5 3.5 0 1 0 19 12.5 3.5 3.5 0 0 0 15.5 9Z" />
    </svg>
  );
}

function CloudGlyph(props: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={props.className}
      strokeWidth={props.strokeWidth ?? 1.75}
    >
      <path
        d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 18Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FlameGlyph(props: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={props.className}
      strokeWidth={props.strokeWidth ?? 1.75}
    >
      <path
        d="M12 3c2 3 1 5 1 7a4 4 0 0 0 5 4c0 4-3.5 7-8 7s-7-3-7-7c0-4 4-7 9-11Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EyeGlyph(props: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={props.className}
      strokeWidth={props.strokeWidth ?? 1.75}
    >
      <path
        d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function ZapGlyph(props: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={props.className}
      strokeWidth={props.strokeWidth ?? 1.75}
    >
      <path
        d="M13 2 4 14h7l-1 8 10-14h-7l0-6Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WindGlyph(props: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={props.className}
      strokeWidth={props.strokeWidth ?? 1.75}
    >
      <path
        d="M4 12h12a3 3 0 1 0-3-3M4 7h8a2.5 2.5 0 1 0-2.5-2.5M4 17h14a2.5 2.5 0 1 1-2.5 2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function KanbanGlyph(props: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={props.className}
      strokeWidth={props.strokeWidth ?? 1.75}
    >
      <rect x="3" y="4" width="6" height="16" rx="1" />
      <rect x="10" y="4" width="5" height="10" rx="1" />
      <rect x="17" y="4" width="4" height="13" rx="1" />
    </svg>
  );
}

const lucide =
  (Icon: ComponentType<{ className?: string; strokeWidth?: number }>) =>
  function LucideSkillIcon({ className }: { className?: string }) {
    return <Icon className={className} strokeWidth={1.75} />;
  };

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  Swift: BrandSwift,
  SwiftUI: BrandSwift,
  SwiftData: lucide(Layers),
  "Apple Foundation Models": lucide(Sparkles),
  "Core ML": lucide(Brain),
  Vision: lucide(ImageIcon),
  "Core Image": lucide(ImageIcon),
  AVFoundation: lucide(Music),
  SpriteKit: lucide(Sparkles),
  PDFKit: lucide(FileType2),
  "Xcode Cloud": lucide(CloudGlyph),
  TestFlight: lucide(Smartphone),
  Python: BrandPython,
  PyTorch: lucide(FlameGlyph),
  OpenCV: lucide(EyeGlyph),
  "Scikit-learn": lucide(Brain),
  MediaPipe: lucide(Workflow),
  Pandas: lucide(Table2),
  NumPy: lucide(Table2),
  Laravel: lucide(Server),
  PHP: lucide(FileCode2),
  FastAPI: lucide(ZapGlyph),
  JavaScript: lucide(Code2),
  HTML5: lucide(Layout),
  CSS3: lucide(Palette),
  "Tailwind CSS": lucide(WindGlyph),
  Bootstrap: lucide(Box),
  MySQL: lucide(Database),
  PostgreSQL: lucide(Database),
  Firebase: BrandFirebase,
  Git: lucide(GitBranch),
  GitHub: BrandGitHub,
  Figma: BrandFigma,
  Jira: lucide(KanbanGlyph),
};

const Fallback = lucide(Terminal);

export function SkillIcon({
  name,
  className = "size-3.5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] ?? Fallback;
  return <Icon className={className} />;
}
