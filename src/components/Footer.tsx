import '../styles/Footer.css';
import { personalInfo, navMenu, contactInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>{personalInfo.name}</h3>
            <p>Software engineering portfolio focused on clean design, practical projects, and placement readiness.</p>
          </div>
          <div className="footer-section">
            <h3>Sections</h3>
            <ul>
              {navMenu.length > 0 ? (
                navMenu.map((item, index) => (
                  <li key={index}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))
              ) : (
                <li><p>No navigation items</p></li>
              )}
            </ul>
          </div>
          <div className="footer-section">
            <h3>Connect</h3>
            <ul>
              <li>
                <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </li>
              <li>
                <a href={contactInfo.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              </li>
              <li>
                <a href={`mailto:${contactInfo.email}`}>Email</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 {personalInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
