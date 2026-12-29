"use client";

import Image from "next/image";
import { useState } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiNestjs,
  SiSpringboot,
  SiDotnet,
  SiFlutter,
} from "react-icons/si";

interface ProfilePhotoProps {
  src: string;
  alt: string;
  initials: string;
}

const technologies = [
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  { name: "NestJS", Icon: SiNestjs, color: "#E0234E" },
  { name: "Spring Boot", Icon: SiSpringboot, color: "#6DB33F" },
  { name: "ASP.NET Core", Icon: SiDotnet, color: "#8B6CF0" },
  { name: "Flutter", Icon: SiFlutter, color: "#54C5F8" },
];

// Répartit les logos à intervalles égaux sur le cercle
const orbit = technologies.map((tech, index) => {
  const angle = (index / technologies.length) * 2 * Math.PI - Math.PI / 2;
  return {
    ...tech,
    left: `${(50 + 43 * Math.cos(angle)).toFixed(3)}%`,
    top: `${(50 + 43 * Math.sin(angle)).toFixed(3)}%`,
  };
});

const animations = `
  @keyframes orbit-spin { to { transform: rotate(360deg); } }
  @keyframes orbit-spin-reverse { to { transform: rotate(-360deg); } }
  @keyframes photo-glow {
    0%, 100% { opacity: .35; transform: scale(1); }
    50% { opacity: .7; transform: scale(1.08); }
  }
  .orbit-ring { animation: orbit-spin 30s linear infinite; }
  .orbit-icon { animation: orbit-spin-reverse 30s linear infinite; }
  .photo-glow { animation: photo-glow 4s ease-in-out infinite; }
  .orbit:hover .orbit-ring,
  .orbit:hover .orbit-icon { animation-play-state: paused; }
  @media (prefers-reduced-motion: reduce) {
    .orbit-ring, .orbit-icon, .photo-glow { animation: none; }
  }
`;

export function ProfilePhoto({ src, alt, initials }: ProfilePhotoProps) {
  const [error, setError] = useState(false);

  return (
    <div className="orbit relative mx-auto flex h-72 w-72 shrink-0 items-center justify-center sm:h-[22rem] sm:w-[22rem]">
      <style>{animations}</style>

      {/* Trajectoire en pointillés */}
      <div
        className="pointer-events-none absolute inset-[7%] rounded-full border border-dashed border-white/10"
        aria-hidden
      />

      {/* Photo */}
      <div className="relative h-48 w-48 sm:h-56 sm:w-56">
        <div className="photo-glow absolute inset-0 rounded-full bg-teal-400/40 blur-2xl" aria-hidden />
        <div className="relative h-full w-full rounded-full bg-gradient-to-br from-teal-400 via-cyan-500 to-indigo-600 p-[3px] shadow-xl shadow-teal-500/20">
          <div className="relative h-full w-full overflow-hidden rounded-full bg-slate-900">
            {!error ? (
              <Image
                src={src}
                alt={alt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 640px) 192px, 224px"
                onError={() => setError(true)}
              />
            ) : (
              <div
                className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 text-4xl font-bold text-teal-300"
                role="img"
                aria-label={alt}
              >
                {initials}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Logos en orbite */}
      <ul className="orbit-ring pointer-events-none absolute inset-0" aria-label="Technologies maîtrisées">
        {orbit.map(({ name, Icon, color, left, top }) => (
          <li
            key={name}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left, top }}
          >
            {/* Rotation inverse : le logo reste droit */}
            <div
              title={name}
              className="orbit-icon pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-900 shadow-lg sm:h-11 sm:w-11"
            >
              <Icon className="h-5 w-5" style={{ color }} aria-hidden />
              <span className="sr-only">{name}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}