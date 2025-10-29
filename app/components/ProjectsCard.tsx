// app/components/ProjectsCard.tsx
import styles from './ProjectsCard.module.css';
import CodeLinkButton from './CodeLinkButton';

// 1. Quitamos la propiedad 'imageSrc' de nuestros datos.
const projectData = [
  {
    id: 1,
    title: 'PROYECTO WEB DE VENTAS',
    description: 'PROYECTO DE CASA DE VENTAS puedes buscar diferentes luegares de empresas ',
    githubUrl: 'https://github.com/XefizouL/parcial-ventas' 
  },
  {
    id: 2,
    title: 'PAGINA WEB PIXABAY',
    description: 'web creada para hacer busquedas sin que sea de forma racial mediante un filtrado junto a un API de pixabay',
    githubUrl: 'https://github.com/XefizouL/filtrado-pixabay'
  },
  // Puedes añadir más proyectos aquí.
];


export default function ProjectsCard() {
  return (
    <section id="proyectos" className="card fade-in delay-2">
      <h2><span className="emoji">🚀</span> Proyectos que he participado</h2>
      
      <div className={styles.projectGrid}>
        {projectData.map((project) => (
          // 2. Quitamos el componente <Image /> de la renderización.
          <div key={project.id} className={styles.projectItem}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <CodeLinkButton url={project.githubUrl} />
          </div>
        ))}
      </div>
    </section>
  );
}