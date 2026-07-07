import '../styles/Experience.css';
import { experience } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="experience-container">
        <h2 className="section-title">Experience</h2>
        <div className="exp-timeline">
          {experience.length > 0 ? (
            experience.map((exp, index) => (
              <div key={index} className={`exp-entry ${index === 0 ? 'exp-entry--current' : ''}`}>
                <div className="exp-timeline-dot">
                  {index === 0 && <span className="exp-pulse" />}
                </div>
                <div className="exp-card">
                  <div className="exp-header">
                    <div className="exp-meta">
                      <span className="exp-duration">{exp.duration}</span>
                      <h3 className="job-title">{exp.title}</h3>
                      <p className="company-name">{exp.company}</p>
                    </div>
                  </div>

                  <div className="exp-content">
                    <ul className="responsibilities-list">
                      {exp.responsibilities.map((resp, respIndex) => (
                        <li key={respIndex} className="responsibility-item">
                          <span className="bullet">▹</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                    {exp.certificateUrl && (
                      <div className="cert-link-wrapper">
                        <a 
                          href={exp.certificateUrl} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="verification-link"
                        >
                          View Certificate ↗
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No experience items added yet</p>
          )}
        </div>
      </div>
    </section>
  );
}
