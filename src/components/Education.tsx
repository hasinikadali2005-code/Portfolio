import '../styles/Education.css';
import { education } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="education">
      <div className="education-container">
        <h2 className="section-title">Education</h2>
        <div className="edu-timeline">
          {education.length > 0 ? (
            education.map((item, index) => (
              <div key={index} className={`edu-entry ${index === 0 ? 'edu-entry--current' : ''}`}>
                <div className="edu-timeline-dot">
                  {index === 0 && <span className="edu-pulse" />}
                </div>
                <div className="edu-card">
                  <div className="edu-top">
                    <div className="edu-left">
                      <span className="edu-duration">{item.duration}</span>
                      <h3 className="edu-degree">{item.degree}</h3>
                      <p className="edu-institution">{item.institution}</p>
                      {item.details && <p className="edu-details">{item.details}</p>}
                    </div>
                    <div className="edu-metric-box">
                      <span className="edu-metric-label">{item.metricLabel}</span>
                      <span className="edu-metric-value">{item.metricValue}</span>
                    </div>
                  </div>
                  {index === 0 && (
                    <span className="edu-current-badge">Currently Pursuing</span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p>No education items added yet</p>
          )}
        </div>
      </div>
    </section>
  );
}
