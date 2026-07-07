import '../styles/Skills.css';
import { skills } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skills.length > 0 ? (
            skills.map((category, index) => (
              <div key={index} className="skill-card">
                <div className="skill-icon">{category.icon}</div>
                <h3 className="skill-title">{category.title}</h3>
                <ul className="skill-list">
                  {category.items.map((skill, skillIndex) => (
                    <li key={skillIndex} className="skill-item">
                      <span className="skill-dot">•</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <p>No skills added yet</p>
          )}
        </div>
      </div>
    </section>
  );
}
