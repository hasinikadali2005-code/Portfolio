import '../styles/Contact.css';
import { contactInfo } from '../data/portfolioData';

// Reusing Icons pattern from Hero
const Icons = {
  GitHub: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  ),
  LinkedIn: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.438-.103.25-.129.599-.129.949v5.418h-3.554s.05-8.746 0-9.637h3.554v1.364c.429-.659 1.191-1.598 2.905-1.598 2.121 0 3.713 1.385 3.713 4.365v5.506zM5.337 9.433c-1.144 0-1.915-.759-1.915-1.708 0-.956.771-1.708 1.906-1.708.038 0 .077 0 .115 0 1.144 0 1.915.751 1.924 1.708 0 .949-.78 1.708-1.924 1.708zm1.6 11.019H3.738V9.814h3.199v10.638zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  Email: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
    </svg>
  ),
  Phone: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
};

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2 className="section-title center-title">Contact</h2>
        <div className="contact-grid">
          <a href={`mailto:${contactInfo.email}`} className="contact-link">
            <div className="contact-icon">{Icons.Email}</div>
            <div className="contact-meta">
              <h3>Email</h3>
              <p>{contactInfo.email}</p>
            </div>
          </a>
          
          <a href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`} className="contact-link">
            <div className="contact-icon">{Icons.Phone}</div>
            <div className="contact-meta">
              <h3>Phone</h3>
              <p>{contactInfo.phone}</p>
            </div>
          </a>

          <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="contact-link">
            <div className="contact-icon">{Icons.GitHub}</div>
            <div className="contact-meta">
              <h3>GitHub</h3>
              <p>github.com/hasinikadali2005-code</p>
            </div>
          </a>

          <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
            <div className="contact-icon">{Icons.LinkedIn}</div>
            <div className="contact-meta">
              <h3>LinkedIn</h3>
              <p>linkedin.com/in/hasini-kadali</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
