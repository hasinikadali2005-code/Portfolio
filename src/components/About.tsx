import '../styles/About.css';
import { about, interests } from '../data/portfolioData';

export default function About() {

  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-left">
            <div className="about-box education-box">
              <h3 className="about-subtitle">Education</h3>
              <div className="education-item">
                <h4>{about.education.degree}</h4>
                <p className="education-specialty">{about.education.specialization}</p>
                <p className="education-school">{about.education.school}</p>
                <p className="education-cgpa">CGPA: <strong>{about.education.cgpa}</strong></p>
              </div>
            </div>

            <div className="about-box experience-box">
              <h3 className="about-subtitle">Experience</h3>
              <p className="experience-text">
                {about.experience}
              </p>
            </div>
          </div>

          <div className="about-right">
            <h3 className="about-subtitle">My Interests</h3>
            <div className="interests-grid">
              {interests.length > 0 ? (
                interests.map((interest, index) => (
                  <div key={index} className="interest-item">
                    <div className="interest-icon">✓</div>
                    <span>{interest}</span>
                  </div>
                ))
              ) : (
                <p>No interests added yet</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
