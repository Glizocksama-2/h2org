import React, { useEffect, useRef } from 'react';
import { MapPin, Users, Calendar, ArrowRight } from 'lucide-react';
import { getOptimizedPaths } from './imageUtils';

const imagePaths = {
  borehole: getOptimizedPaths('/optimized-images/borehole'),
  drinkingWater: getOptimizedPaths('/optimized-images/drinking_water'),
  communityGathering: getOptimizedPaths('/optimized-images/community_gathering'),
};

const projects = [
  {
    image: imagePaths.borehole,
    status: 'Completed',
    statusClass: 'status-completed',
    location: 'Kajiado County',
    title: 'Borehole Well #14 — Ildamat',
    desc: 'Solar-powered borehole water system providing clean water to 3 adjoining villages. Complete with elevated water tanks and distribution taps.',
    metricNum: '2,400',
    metricLabel: 'People served',
    dateNum: 'Mar 2025',
    dateLabel: 'Completed',
  },
  {
    image: imagePaths.drinkingWater,
    status: 'Active',
    statusClass: 'status-active',
    location: 'Nakuru County',
    title: 'School Sanitation — Molo Primary',
    desc: 'Installing modern eco-san latrines, school-wide handwashing stations, and conducting training for student hygiene councils.',
    metricNum: '640',
    metricLabel: 'Students served',
    dateNum: '68%',
    dateLabel: 'Completed',
  },
  {
    image: imagePaths.communityGathering,
    status: 'Planned',
    statusClass: 'status-planned',
    location: 'Machakos County',
    title: 'Community Farm Drip Irrigation',
    desc: 'Installing gravity solar pump and drip tubing networks for a cooperative farm. Training women in climate-resilient farming techniques.',
    metricNum: '45',
    metricLabel: 'Cooperative families',
    dateNum: 'Q3 2026',
    dateLabel: 'Target Launch',
  },
];

export default function Projects() {
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const cards = containerRef.current.querySelectorAll('.reveal');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section section-dark" id="projects" ref={containerRef}>
      {/* Wave Divider Top */}
      <div className="wave-divider wave-divider-top dark-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86C218.59,62.13,150.31,43.76,88.43,26.85,57.05,18.3,26.9,8.75,0,0V120H1200V95.83C1132.19,118.92,1055.71,111.31,985.66,92.83Z"></path>
        </svg>
      </div>

      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">
            <MapPin size={12} style={{ marginRight: '6px' }} />
            Our Work
          </div>
          <h2>Active Projects Across Kenya</h2>
          <p>Every project is coordinates-tracked, photo-verified, and owned by local community water committees.</p>
        </div>

        <div className="projects-list">
          {projects.map((project, idx) => (
            <div 
              key={idx} 
              className={`project-row ${idx % 2 === 1 ? 'row-reverse' : ''} reveal`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {/* Media Column */}
                            <div className="project-media-col">
                              <div className="project-img-wrapper" style={{ backgroundImage: `url(${project.image.src})` }}>
                                <span className={`project-status ${project.statusClass}`}>
                                  {project.status}
                                </span>
                              </div>
                            </div>

              {/* Content Column */}
              <div className="project-content-col">
                <div className="project-location-badge">
                  <MapPin size={14} />
                  <span>{project.location}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                
                <div className="project-metrics">
                  <div className="project-metric-card">
                    <Users size={16} className="metric-icon" />
                    <div className="metric-text">
                      <span>{project.metricLabel}</span>
                      <strong>{project.metricNum}</strong>
                    </div>
                  </div>

                  <div className="project-metric-card">
                    <Calendar size={16} className="metric-icon" />
                    <div className="metric-text">
                      <span>{project.dateLabel}</span>
                      <strong>{project.dateNum}</strong>
                    </div>
                  </div>
                </div>

                <div className="project-action-row">
                  <a href="#donate" className="project-link-btn">
                    <span>Support This Project</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .projects-list {
          display: flex;
          flex-direction: column;
          gap: 90px;
          margin-top: 40px;
        }

        .project-row {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 64px;
          align-items: center;
        }

        .project-row.row-reverse {
          grid-template-columns: 0.9fr 1.1fr;
        }

        .project-row.row-reverse .project-media-col {
          grid-column: 2;
        }

        .project-row.row-reverse .project-content-col {
          grid-column: 1;
        }

        .project-media-col {
          position: relative;
        }

        .project-img-wrapper {
                  position: relative;
                  border-radius: var(--radius-xl); /* High radius 2.5rem */
                  overflow: hidden;
                  box-shadow: var(--shadow-lg); /* Wide spread, diffused shadow */
                  border: 1px solid rgba(255, 255, 255, 0.08);
                  aspect-ratio: 16 / 10;
                  background-size: cover;
                  background-position: center;
                  background-repeat: no-repeat;
                  transition: var(--transition);
                }

                .project-img-wrapper:hover {
                  transform: scale(1.04);
                }

        .project-status {
          position: absolute;
          top: 20px;
          right: 20px;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .status-completed {
          background: rgba(34, 197, 94, 0.15);
          color: #86EFAC;
          border: 1px solid rgba(134, 239, 172, 0.3);
        }

        .status-active {
          background: rgba(245, 166, 35, 0.15);
          color: var(--amber);
          border: 1px solid rgba(245, 166, 35, 0.3);
        }

        .status-planned {
          background: rgba(255, 255, 255, 0.08);
          color: rgba(255, 255, 255, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .project-content-col {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .project-location-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--teal-glow);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .project-content-col h3 {
          font-size: clamp(26px, 3.5vw, 36px);
          color: var(--white);
          margin-bottom: 18px;
          font-weight: 800;
        }

        .project-desc {
          font-size: 16px;
          color: rgba(255, 255, 255, 0.75);
          margin-bottom: 32px;
          line-height: 1.7;
          max-width: 540px;
        }

        .project-metrics {
          display: flex;
          gap: 20px;
          margin-bottom: 36px;
        }

        .project-metric-card {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-md);
          padding: 16px 20px;
        }

        .metric-icon {
          color: var(--teal-glow);
        }

        .metric-text {
          display: flex;
          flex-direction: column;
        }

        .metric-text span {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.45);
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .metric-text strong {
          font-family: 'Outfit', sans-serif;
          font-size: 20px;
          color: var(--white);
          line-height: 1.2;
          font-weight: 800;
        }

        .project-link-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
          font-weight: 700;
          color: var(--teal-glow);
          transition: var(--transition);
        }

        .project-link-btn:hover {
          color: var(--white);
          transform: translateX(4px);
        }

        /* Responsive stack */
        @media (max-width: 992px) {
          .project-row, .project-row.row-reverse {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          
          .project-row.row-reverse .project-media-col,
          .project-row.row-reverse .project-content-col {
            grid-column: auto;
          }

          .project-desc {
            max-width: 100%;
          }

          .projects-list {
            gap: 64px;
          }
        }
      ` }} />
    </section>
  );
}
