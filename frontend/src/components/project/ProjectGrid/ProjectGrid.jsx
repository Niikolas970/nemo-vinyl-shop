import ProjectCard from '@/components/project/ProjectCard/ProjectCard';
import styles from './ProjectGrid.module.scss';

function ProjectGrid({ projects }) {
  if (!projects?.length) {
    return <p className={styles.empty}>No hay trabajos para mostrar.</p>;
  }

  return (
    <div className={styles.grid}>
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}

export default ProjectGrid;
