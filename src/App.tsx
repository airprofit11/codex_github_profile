import styles from './App.module.css';
import { Header } from './components/Header';
import { experience, navItems, profile, projects, skillGroups } from './data/portfolio';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';

const featuredProjects = projects.filter((project) => project.featured);

function App() {
  return (
    <div className={styles.page}>
      <div className={styles.backdropTop} aria-hidden="true" />
      <div className={styles.backdropBottom} aria-hidden="true" />

      <Header name={profile.name} navItems={navItems} />

      <main className={styles.main}>
        <HeroSection profile={profile} />
        <ProjectsSection projects={featuredProjects} />
        <AboutSection profile={profile} />
        <SkillsSection skillGroups={skillGroups} />
        <ExperienceSection experience={experience} />
        <ContactSection profile={profile} />
      </main>
    </div>
  );
}

export default App;

