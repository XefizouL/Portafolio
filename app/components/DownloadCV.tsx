// app/components/DownloadCV.tsx
import styles from './DownloadCV.module.css'; // <-- 1. Importa los nuevos estilos

export default function DownloadCV() {
  return (
    <section id="descarga" className="card fade-in delay-4">
      <h2><span className="emoji">📄</span> Hoja de Vida (CV)</h2>
      
      {/* 2. Usamos el nuevo contenedor con sus estilos */}
      <div className={styles.downloadContainer}>
        
        <div className={styles.downloadText}>
          <h3>¿Interesado en mi perfil completo?</h3>
          <p>Obtén todos los detalles sobre mi formación y competencias.</p>
        </div>

        {/* 3. Actualizamos el botón para que incluya un ícono SVG */}
        <a href="/doc/Hoja_de_Vida.pdf" download className="download-button">
          {/* Icono de Descarga SVG */}
          <svg
            className="download-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          Descargar CV
        </a>
      </div>
    </section>
  );
}