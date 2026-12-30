import type { ReactNode } from "react";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiNestjs, SiSpringboot, SiDotnet,
  SiLaravel, SiFlutter, SiDocker, SiGithubactions, SiGithub, SiJavascript,
  SiTypescript, SiOpenjdk, SiPython, SiPhp, SiR,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

const size = "h-4 w-4 shrink-0";

export const skillLogos: Record<string, ReactNode> = {
  "React.js": <SiReact className={size} color="#61DAFB" />,
  "Next.js": <SiNextdotjs className={size} color="#FFFFFF" />,
  "Node.js": <SiNodedotjs className={size} color="#5FA04E" />,
  NestJS: <SiNestjs className={size} color="#E0234E" />,
  "Spring Boot": <SiSpringboot className={size} color="#6DB33F" />,
  "ASP.NET Core": <SiDotnet className={size} color="#8B6CF0" />,
  Laravel: <SiLaravel className={size} color="#FF2D20" />,
  Flutter: <SiFlutter className={size} color="#54C5F8" />,
  "React Native": <SiReact className={size} color="#61DAFB" />,
  Docker: <SiDocker className={size} color="#2496ED" />,
  "CI/CD": <SiGithubactions className={size} color="#2088FF" />,
  GitHub: <SiGithub className={size} color="#FFFFFF" />,
  JavaScript: <SiJavascript className={size} color="#F7DF1E" />,
  TypeScript: <SiTypescript className={size} color="#3178C6" />,
  Java: <SiOpenjdk className={size} color="#F89820" />,
  "C#": <TbBrandCSharp className={size} color="#A179DC" />,
  Python: <SiPython className={size} color="#4B8BBE" />,
  PHP: <SiPhp className={size} color="#8892BF" />,
  R: <SiR className={size} color="#276DC3" />,
  // Drapeaux dessinés en SVG (les emojis drapeaux ne s'affichent pas sous Windows)
  "Français": (
    <svg viewBox="0 0 3 2" className="h-3 w-4 shrink-0 rounded-sm">
      <path fill="#0055A4" d="M0 0h1v2H0z" />
      <path fill="#fff" d="M1 0h1v2H1z" />
      <path fill="#EF4135" d="M2 0h1v2H2z" />
    </svg>
  ),
  "Anglais technique": (
    <svg viewBox="0 0 60 40" className="h-3 w-4 shrink-0 rounded-sm">
      <path fill="#012169" d="M0 0h60v40H0z" />
      <path stroke="#fff" strokeWidth="8" d="M0 0l60 40M60 0L0 40" />
      <path stroke="#C8102E" strokeWidth="3" d="M0 0l60 40M60 0L0 40" />
      <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
      <path stroke="#C8102E" strokeWidth="8" d="M30 0v40M0 20h60" />
    </svg>
  ),
};