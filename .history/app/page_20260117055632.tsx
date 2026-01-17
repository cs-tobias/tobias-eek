const projects = [
  { name: "Motion Index", url: "#" },
  { name: "The Watch", url: "#" },
  { name: "Cinesuit", url: "#" },
  { name: "Seat Viewer", url: "#" },
  { name: "3D Design", url: "#" },
  { name: "Movies", url: "#" },
  { name: "Seat Viewer", url: "#" },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black gap-16 px-6">
      <h1 className="text-2xl font-light tracking-[0.3em] sm:text-3xl md:text-4xl animate-fade-in text-shimmer uppercase">
        Tobias Eek
      </h1>
      <nav className="flex gap-8 sm:gap-12 text-[11px] tracking-[0.2em] uppercase animate-fade-in-up">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline"
          >
            {project.name}
          </a>
        ))}
      </nav>
    </main>
  );
}
