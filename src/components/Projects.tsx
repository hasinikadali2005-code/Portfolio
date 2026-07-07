import '../styles/Projects.css';
import { projects } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.length > 0 ? (
            projects.map((project) => (
              <div key={project.id} className="project-card">
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  {project.duration && (
                    <p className="project-duration">{project.duration}</p>
                  )}
                  <p className="project-description">
                    {project.description}
                  </p>
                  
                  <div className="technologies-section">
                    <div className="project-tags">
                      {project.technologies.map((tech, index) => (
                        <span key={index} className="tag">{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project-links">
                    <a href={project.github} className="project-link outline-link" target="_blank" rel="noopener noreferrer">
                      GitHub Repo ↗
                    </a>
                    {project.liveDemo && (
                      <a href={project.liveDemo} className="project-link outline-link" target="_blank" rel="noopener noreferrer">
                        Live Demo ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No projects added yet</p>
          )}
        </div>
      </div>
    </section>
  );
}
