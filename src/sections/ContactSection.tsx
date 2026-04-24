import { useReveal } from '../hooks/useReveal';
import { isExternalLink, resolveAssetUrl } from '../lib/assets';
import type { Profile } from '../types/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import styles from './ContactSection.module.css';

type ContactSectionProps = {
  profile: Profile;
};

export function ContactSection({ profile }: ContactSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="contact"
      ref={ref}
      className={`surfaceSection ${styles.section}`}
      data-reveal={isVisible ? 'visible' : 'hidden'}
    >
      <SectionHeading
        label="Contact"
        title="함께 만들고 싶은 제품이 있다면 편하게 연락 주세요"
        description="채용, 협업, 사이드 프로젝트 제안 모두 환영합니다. 빠르게 읽히는 정보와 바로 연결되는 행동을 한 곳에 모았습니다."
      />

      <div className={styles.layout}>
        <div className={styles.message}>
          <p>{profile.availability}</p>
          <div className={styles.actions}>
            <a className="buttonPrimary" href={`mailto:${profile.email}`}>
              이메일 보내기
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

        <div className={styles.links}>
          {profile.links.map((link) => (
            <a
              key={link.label}
              className={styles.linkCard}
              href={link.href}
              target={isExternalLink(link.href, link.external) ? '_blank' : undefined}
              rel={isExternalLink(link.href, link.external) ? 'noreferrer' : undefined}
            >
              <div>
                <p className={styles.linkLabel}>{link.label}</p>
                <p className={styles.linkHref}>{link.href.replace('mailto:', '')}</p>
              </div>
              {link.note ? <span className={styles.linkNote}>{link.note}</span> : null}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

