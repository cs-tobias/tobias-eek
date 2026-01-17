const projects = [
  { name: "Motion Index", url: "https://motionindex.io" },
  { name: "The Watch", url: "#" },
  { name: "Cinesuit", url: "https://www.cinesuit.com/" },
  { name: "3D Design", url: "https://www.instagram.com/tobias.eek/" },
  { name: "Movies", url: "https://www.sfanytime.com/no/movie/untied" },
  { name: "Seat Viewer", url: "https://www.seatviewer.io/" },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black gap-16 px-6">
      <nav className="flex gap-8 sm:gap-12 text-[12px] tracking-[0.2em] uppercase animate-fade-in-up">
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
