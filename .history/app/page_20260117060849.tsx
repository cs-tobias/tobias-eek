"use client";

import { useState } from "react";

const projects = [
  { name: "Motion Index", url: "https://motionindex.io" },
  { name: "THE WATCH", url: "#", comingSoon: true },
  { name: "Cinesuit", url: "https://www.cinesuit.com/" },
  { name: "3D Design", url: "https://www.instagram.com/tobias.eek/" },
  { name: "Movies", url: "https://www.sfanytime.com/no/movie/untied" },
  { name: "Seat Viewer", url: "https://www.seatviewer.io/" },
];

export default function Home() {
  const [showComingSoon, setShowComingSoon] = useState(false);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black gap-16 px-6">
      <nav className="flex gap-8 sm:gap-12 text-[12px] tracking-[0.2em] uppercase animate-fade-in-up">
        {projects.map((project, index) =>
          project.comingSoon ? (
            <button
              key={index}
              onClick={() => setShowComingSoon(true)}
              className="link-underline cursor-pointer bg-transparent border-none"
            >
              {project.name}
            </button>
          ) : (
            <a
              key={index}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              {project.name}
            </a>
          ),
        )}
      </nav>

      {showComingSoon && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 animate-fade-in cursor-pointer"
          onClick={() => setShowComingSoon(false)}
        >
          <div className="text-center">
            <p className="text-[11px] tracking-[0.3em] uppercase text-white/60">
              Coming Soon
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
