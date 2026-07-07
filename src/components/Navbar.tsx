import { useState, useEffect } from 'react';
import '../styles/Navbar.css';
import { personalInfo, navMenu } from '../data/portfolioData';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Active section detection
      const sections = navMenu.map(item => item.href.replace('#', ''));
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const nameParts = personalInfo.name.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');

  return (
    <header className={`navbar-shell ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo">
            <a href="#home" aria-label="Go to top of page" onClick={closeMenu}>
              {firstName}<span>{lastName ? ` ${lastName}` : ''}</span>
            </a>
          </div>

          <button
            className={`navbar-hamburger ${isMenuOpen ? 'is-active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            <span className="hamburger-box">
              <span className="hamburger-inner"></span>
            </span>
          </button>

          <ul className={`nav-menu ${isMenuOpen ? 'nav-menu-active' : ''}`}>
            {navMenu.length > 0 ? (
              navMenu.map((item, index) => {
                const sectionId = item.href.replace('#', '');
                const isActive = activeSection === sectionId;
                const isLast = index === navMenu.length - 1;
                return (
                  <li key={index}>
                    <a
                      href={item.href}
                      className={`nav-link ${isLast ? 'nav-link-highlight' : ''} ${isActive && !isLast ? 'nav-link-active' : ''}`}
                      onClick={closeMenu}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })
            ) : (
              <li><p>No navigation items</p></li>
            )}
          </ul>
        </div>
      </nav>
    </header>
  );
}
