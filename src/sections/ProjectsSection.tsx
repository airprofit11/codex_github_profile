import { useReveal } from '../hooks/useReveal';
import type { Project } from '../types/portfolio';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import styles from './ProjectsSection.module.css';

type ProjectsSectionProps = {
  projects: Project[];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="projects"
      ref={ref}
      className={`surfaceSection ${styles.section}`}
      data-reveal={isVisible ? 'visible' : 'hidden'}
    >
      <SectionHeading
        label="Featured Projects"
        title="대표 프로젝트"
        description="문제의 맥락과 내가 만든 변화가 함께 보이도록, 결과 중심으로 정리한 프로젝트입니다."
      />

      <div className={styles.grid}>
        {projects.map((project) => (
          <div key={project.title} className={styles.gridItem}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}

