import type { Profile } from '../types/portfolio';
import { resolveAssetUrl } from '../lib/assets';
import styles from './HeroSection.module.css';

type HeroSectionProps = {
  profile: Profile;
};

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>Developer Portfolio</p>
        <div className={styles.headingWrap}>
          <p className={styles.location}>{profile.location}</p>
          <h1 className={styles.title}>
            {profile.name}
            <span>{profile.role}</span>
          </h1>
        </div>

        <p className={styles.tagline}>{profile.tagline}</p>
        <p className={styles.summary}>{profile.summary}</p>

        <div className={styles.focus}>
          {profile.focus.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className={styles.actions}>
          <a className="buttonPrimary" href="#projects">
            프로젝트 보기
          </a>
          <a
            className="buttonSecondary"
            href={resolveAssetUrl(profile.resumeFile)}
            download
          >
            이력서 다운로드
          </a>
        </div>
      </div>

      <aside className={styles.panel} aria-label="핵심 요약">
        <div className={styles.panelIntro}>
          <p className={styles.panelLabel}>How I Work</p>
          <p className={styles.panelText}>{profile.availability}</p>
        </div>

        <div className={styles.metricList}>
          {profile.metrics.map((metric) => (
            <div key={metric.label} className={styles.metricCard}>
              <p className={styles.metricLabel}>{metric.label}</p>
              <p className={styles.metricValue}>{metric.value}</p>
              <p className={styles.metricDetail}>{metric.detail}</p>
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}

