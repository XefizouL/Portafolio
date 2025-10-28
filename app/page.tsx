// app/page.tsx
import ProfileCard from "./components/ProfileCard";
import ProjectsCard from "./components/ProjectsCard";
import DownloadCV from "./components/DownloadCV";
import GitHubButton from "./components/GitHubButton"; // <-- 1. Importar
import ExperienceCard from "./components/ExperienceCard";

export default function Home() {
  return (
    <>
      <header className="header">
        <div className="container">
          <h1>Mi Portafolio Profesional</h1>
          <p>Un vistazo a mi trayectoria y proyectos</p>
          <GitHubButton /> {/* <-- 2. Agregar el componente aquí */}
        </div>
      </header>

      <main className="container">
        <ProfileCard />
        <ProjectsCard />
        <ExperienceCard />
        <DownloadCV />
        
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 - Mi Portafolio Profesional</p>
          {/* Opcional: También puedes agregarlo aquí si quieres */}
        </div>
      </footer>
    </>
  );
}