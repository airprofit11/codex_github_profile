import { useReveal } from '../hooks/useReveal';
import type { ExperienceItem } from '../types/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import styles from './ExperienceSection.module.css';

type ExperienceSectionProps = {
  experience: ExperienceItem[];
};

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="experience"
      ref={ref}
      className={`surfaceSection ${styles.section}`}
      data-reveal={isVisible ? 'visible' : 'hidden'}
    >
      <SectionHeading
        label="Experience"
        title="경험은 기능보다 역할과 변화 중심으로 설명합니다"
        description="어떤 조직에서 어떤 역할을 맡았고, 그 안에서 무엇을 바꿨는지를 한눈에 읽을 수 있도록 정리했습니다."
      />

      <div className={styles.timeline}>
        {experience.map((item) => (
          <article key={`${item.company}-${item.period}`} className={styles.item}>
            <div className={styles.marker} aria-hidden="true" />
            <div className={styles.content}>
              <p className={styles.period}>{item.period}</p>
              <h3>{item.role}</h3>
              <p className={styles.company}>{item.company}</p>
              <p className={styles.description}>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

