import styles from './SectionHeading.module.css';

type SectionHeadingProps = {
  label: string;
  title: string;
  description: string;
};

export function SectionHeading({
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className={styles.header}>
      <p className={styles.label}>{label}</p>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
    </div>
  );
}

