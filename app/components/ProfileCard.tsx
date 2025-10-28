// app/components/ProfileCard.tsx
import Image from 'next/image';
import styles from './ProfileCard.module.css'; // <-- 1. Importa los nuevos estilos

export default function ProfileCard() {
  return (
    <section id="perfil" className="card fade-in delay-1">
      
      {/* 2. Estructura para foto y texto lado a lado */}
      <div className={styles.profileContainer}>

        {/* Contenedor de la Imagen */}
        <div className={styles.imageContainer}>
          <Image
            src="/img/portafo.jpg" // <-- La ruta a tu foto
            alt="Foto de perfil"
            width={150}
            height={150}
            className={styles.profileImage}
            priority // Ayuda a que la foto cargue más rápido (importante para imágenes visibles al inicio)
          />
        </div>

        {/* Contenedor del Texto */}
        <div className={styles.textContainer}>
          <h2><span className="emoji">👤</span> Quién soy yo</h2>
          <p>
            Estudiante de [Tu Carrera] con un gran interés en el desarrollo de soluciones tecnológicas innovadoras. Me caracterizo por mi rápido aprendizaje, mi capacidad para trabajar en equipo y mi proactividad para resolver problemas complejos.
          </p>
        </div>

      </div>

      {/* Las competencias pueden ir fuera del contenedor flex para ocupar todo el ancho */}
      <div style={{ marginTop: '25px' }}>
        <h3>Competencias Clave (Soft Skills)</h3>
        <ul>
          <li><strong>Comunicación Asertiva:</strong> Habilidad para expresar ideas de manera clara y respetuosa.</li>
          <li><strong>Resolución de Problemas:</strong> Capacidad para analizar situaciones y proponer soluciones efectivas.</li>
          <li><strong>Pensamiento Analítico:</strong> Poder analizar problemas complejos y darles soluciones estructuradas.</li>
          <li><strong>Adaptabilidad:</strong> Flexibilidad para ajustarme a nuevos entornos y tecnologías.</li>
        </ul>
      </div>

    </section>
  );
}