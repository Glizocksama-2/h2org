import React, { useEffect, useRef } from 'react';
import { Droplet, Leaf, GraduationCap, Compass, Heart, MapPin } from 'lucide-react';
import { getOptimizedPaths } from './imageUtils';
import { OptimizedImage } from './OptimizedImage';

const classroomPaths = getOptimizedPaths('/optimized-images/classroom');

const pillars = [
  { icon: <Droplet size={18} />, title: 'Water & Sanitation' },
  { icon: <Leaf size={18} />, title: 'Agriculture' },
  { icon: <GraduationCap size={18} />, title: 'Education' },
  { icon: <Heart size={18} />, title: 'Community Health' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const elements = sectionRef.current.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section section-cream" id="about" ref={sectionRef}>
      {/* SVG Wave Transition Top */}
      <div className="wave-divider wave-divider-top cream-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,88.43,26.85,150.31,43.76,218.59,62.13,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrap reveal">
                      <OptimizedImage
                        src={classroomPaths.src}
                        avifSrc={classroomPaths.avifSrc}
                        webpSrc={classroomPaths.webpSrc}
                        alt="Children in a bright classroom"
                        width={800}
                        height={480}
                        loading="lazy"
                        decoding="async"
                        className="about-img"
                      />
                      <div className="about-image-badge">
                        <MapPin size={14} style={{ marginRight: '4px' }} />
                        Nairobi, Kenya · Est. 2019
                      </div>
                    </div>
          
          <div className="about-text-wrap reveal">
            <div className="section-label">
              <Compass size={12} style={{ marginRight: '6px' }} />
              Our Story
            </div>
            <h2>Founded on a Promise to Empower</h2>
            <p className="about-paragraph">
              H2Org Foundation was born in 2019 when our founders witnessed children walking up to six hours daily under scorching sun just to collect turbid, contaminated water. That single reality sparked our mission: no community should be denied clean water.
            </p>
            <p className="about-paragraph">
              Today, inspired by models like Farm Africa, we focus on combining clean water infrastructure with local economic opportunities. We construct solar-powered boreholes, supply drip-irrigation inputs for smallholder farms, and teach agricultural business skills to cooperatives. We don't just dig wells; we anchor independence.
            </p>

            <div className="about-pillars">
              {pillars.map((pillar, idx) => (
                <div key={idx} className="about-pillar">
                  <div className="about-pillar-icon">{pillar.icon}</div>
                  <span>{pillar.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .about-image-wrap {
          position: relative;
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          border: 4px solid var(--white);
        }

        .about-img {
          width: 100%;
          height: 480px;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .about-image-wrap:hover .about-img {
          transform: scale(1.03);
        }

        .about-image-badge {
          position: absolute;
          bottom: 24px;
          left: 24px;
          background: rgba(15, 27, 45, 0.9);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: var(--white);
          padding: 12px 20px;
          border-radius: var(--radius-md);
          font-size: 14px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
          border: 1px solid rgba(255, 255, 255, 0.15);
        }

        .about-text-wrap h2 {
          font-size: clamp(28px, 4vw, 38px);
          margin-bottom: 20px;
          color: var(--navy);
          letter-spacing: -0.025em;
          font-weight: 800;
        }

        .about-paragraph {
          color: var(--text);
          margin-bottom: 18px;
          font-size: 15.5px;
          line-height: 1.65;
        }

        .about-pillars {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-top: 32px;
        }

        .about-pillar {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px;
          background: var(--white);
          border-radius: var(--radius-md);
          font-size: 14px;
          font-weight: 700;
          color: var(--navy);
          border: 1px solid var(--gray-200);
          box-shadow: var(--shadow-sm);
          transition: var(--transition);
        }

        .about-pillar:hover {
          border-color: var(--teal);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .about-pillar-icon {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: var(--teal-muted);
          color: var(--teal);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          flex-shrink: 0;
        }

        @media (max-width: 1024px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .about-img {
            height: 360px;
          }
        }
      ` }} />
    </section>
  );
}
