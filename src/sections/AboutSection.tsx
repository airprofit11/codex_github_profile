import { useReveal } from '../hooks/useReveal';
import type { Profile } from '../types/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import styles from './AboutSection.module.css';

type AboutSectionProps = {
  profile: Profile;
};

export function AboutSection({ profile }: AboutSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`surfaceSection ${styles.section}`}
      data-reveal={isVisible ? 'visible' : 'hidden'}
    >
      <SectionHeading
        label="About"
        title="문제를 구조로 바꾸는 개발을 지향합니다"
        description="좋은 포트폴리오는 보기 좋은 소개 페이지가 아니라, 내가 어떤 방식으로 일하는지 드러나는 제품이어야 한다고 생각합니다."
      />

      <div className={styles.layout}>
        <div className={styles.story}>
          {profile.introduction.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className={styles.strengths}>
          {profile.strengths.map((item) => (
            <article key={item.title} className={styles.card}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

