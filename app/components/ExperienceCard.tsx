// app/components/ExperienceCard.tsx
import styles from './ExperienceCard.module.css';

// --- ¡IMPORTANTE! Llena esto con tu experiencia ---
// Si no tienes experiencia, simplemente deja el array vacío: const experienceData = [];
const experienceData = [
  {
    id: 1,
    role: 'Desarrollador Frontend (Prácticas)',
    company: 'Tech Solutions Inc.',
    date: 'Enero 2024 - Junio 2024',
    description: [
      'Colaboré en el desarrollo de la interfaz de usuario para una aplicación web usando React y TypeScript.',
      'Ayudé a implementar diseños responsivos para asegurar la compatibilidad en dispositivos móviles.',
      'Participé en reuniones de equipo y en la revisión de código para mejorar la calidad del software.',
    ],
  },
  {
    id: 2,
    role: 'Asistente de Desarrollo (Freelance)',
    company: 'Proyecto Universitario X',
    date: 'Agosto 2023 - Diciembre 2023',
    description: [
      'Desarrollé un pequeño sistema de gestión de inventario utilizando Python y una base de datos SQLite.',
      'Documenté el código y creé manuales de usuario para facilitar su mantenimiento y uso.',
    ],
  },
];

export default function ExperienceCard() {
  // Si no hay experiencia, la sección no se mostrará en la página.
  if (experienceData.length === 0) {
    return null;
  }

  return (
    // Asignamos el delay-3 para la animación
    <section id="experiencia" className="card fade-in delay-3">
      <h2><span className="emoji">💼</span> Experiencia Profesional</h2>
      
      <div className={styles.timeline}>
        {experienceData.map((exp) => (
          <div key={exp.id} className={styles.timelineItem}>
            <div className={styles.timelineContent}>
              <h3 className={styles.timelineRole}>{exp.role}</h3>
              <div className={styles.timelineInfo}>
                <span className={styles.timelineCompany}>{exp.company}</span>
                <span className={styles.timelineDate}>{exp.date}</span>
              </div>
              <ul className={styles.timelineDescription}>
                {exp.description.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}