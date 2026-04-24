import { useReveal } from '../hooks/useReveal';
import type { SkillGroup } from '../types/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import styles from './SkillsSection.module.css';

type SkillsSectionProps = {
  skillGroups: SkillGroup[];
};

export function SkillsSection({ skillGroups }: SkillsSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      className={`surfaceSection ${styles.section}`}
      data-reveal={isVisible ? 'visible' : 'hidden'}
    >
      <SectionHeading
        label="Skills"
        title="기술은 도구지만, 선택 기준은 분명하게"
        description="새로운 기술을 빠르게 적용하기보다 제품과 팀에 맞는 구조를 고르는 데 더 큰 비중을 둡니다."
      />

      <div className={styles.grid}>
        {skillGroups.map((group) => (
          <article key={group.category} className={styles.card}>
            <div className={styles.cardHeader}>
              <h3>{group.category}</h3>
              <p>{group.summary}</p>
            </div>

            <div className={styles.tags}>
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

