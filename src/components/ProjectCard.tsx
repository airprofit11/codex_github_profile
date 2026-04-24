import type { Project } from '../types/portfolio';
import { isExternalLink, resolveAssetUrl } from '../lib/assets';
import styles from './ProjectCard.module.css';

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      {project.thumbnail ? (
        <div className={styles.thumbnailFrame}>
          <img
            className={styles.thumbnail}
            src={resolveAssetUrl(project.thumbnail)}
            alt={`${project.title} 프로젝트 썸네일`}
            loading="lazy"
          />
        </div>
      ) : null}

      <div className={styles.content}>
        <div className={styles.header}>
          <div>
            <p className={styles.period}>{project.period}</p>
            <h3 className={styles.title}>{project.title}</h3>
          </div>
          <span className={styles.badge}>Featured</span>
        </div>

        <p className={styles.summary}>{project.summary}</p>

        <div className={styles.block}>
          <p className={styles.blockLabel}>Problem</p>
          <p className={styles.challenge}>{project.challenge}</p>
        </div>

        <div className={styles.block}>
          <p className={styles.blockLabel}>Contribution</p>
          <ul className={styles.list}>
            {project.contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className={styles.meta}>
          <div className={styles.stack}>
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className={styles.outcomes}>
            {project.outcomes.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <div className={styles.links}>
          {project.links.map((link) => (
            <a
              key={link.label}
              className={styles.link}
              href={link.href}
              target={isExternalLink(link.href, link.external) ? '_blank' : undefined}
              rel={isExternalLink(link.href, link.external) ? 'noreferrer' : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

