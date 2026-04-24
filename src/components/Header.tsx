import { useEffect, useState } from 'react';

import type { NavigationItem } from '../types/portfolio';
import styles from './Header.module.css';

type HeaderProps = {
  name: string;
  navItems: NavigationItem[];
};

export function Header({ name, navItems }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const brandMark = name.trim().slice(0, 2);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header className={styles.shell}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#top" aria-label="첫 화면으로 이동">
          <span className={styles.brandMark}>{brandMark}</span>
          <span className={styles.brandText}>
            <strong>{name}</strong>
            <span>Portfolio</span>
          </span>
        </a>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={isOpen}
          aria-controls="global-navigation"
          onClick={() => {
            setIsOpen((current) => !current);
          }}
        >
          메뉴
        </button>

        <nav
          id="global-navigation"
          className={[styles.nav, isOpen ? styles.navOpen : ''].join(' ')}
          aria-label="주요 메뉴"
        >
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={handleLinkClick}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

