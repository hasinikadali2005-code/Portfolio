import '../styles/Certifications.css';
import { certifications } from '../data/portfolioData';

// Reusable card renderer — identical design for all three groups
function CertCard({ certification, index }: { certification: typeof certifications[0]; index: number }) {
  return (
    <div key={index} className="certification-card">
      <div className="certification-header">
        <div>
          <p className="certification-type">{certification.type}</p>
          <h3 className="certification-title">{certification.title}</h3>
        </div>
      </div>

      <p className="certification-issuer">{certification.subtitle}</p>

      {certification.items.length > 0 ? (
        <div className="certification-items">
          {certification.items.map((item, itemIndex) => (
            <div key={itemIndex} className="certification-item">
              <span className="item-bullet">•</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="certification-description">
          Completed through an industry-aligned learning pathway focused on practical skills and applied knowledge.
        </p>
      )}

      {certification.verificationUrl && (
        <a href={certification.verificationUrl} target="_blank" rel="noopener noreferrer" className="verification-link">
          View Certificate ↗
        </a>
      )}
    </div>
  );
}

export default function Certifications() {
  const certs      = certifications.filter(c => c.category === 'certification');
  const hackathons  = certifications.filter(c => c.category === 'hackathon');

  return (
    <section id="certifications" className="certifications">
      <div className="certifications-container">

        {/* ── Certifications ─────────────────────────────────── */}
        <h2 className="section-title">Certifications</h2>
        <div className="certifications-grid">
          {certs.map((cert, i) => <CertCard key={i} certification={cert} index={i} />)}
        </div>

        {/* ── Hackathons & Workshops ─────────────────────────── */}
        <h2 className="section-title achievements-subheading">Hackathons &amp; Workshops</h2>
        <div className="certifications-grid">
          {hackathons.map((cert, i) => <CertCard key={i} certification={cert} index={i} />)}
        </div>

      </div>
    </section>
  );
}
