import React, { useEffect, useRef } from 'react';
import { Droplet, School, Leaf, Sparkles } from 'lucide-react';
import { getOptimizedPaths } from './imageUtils';

const communityPaths = getOptimizedPaths('/optimized-images/community_gathering');

export default function ImpactCards() {
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    const cards = containerRef.current.querySelectorAll('.reveal');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section section-cream" id="impact" ref={containerRef}>
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">
            <Sparkles size={12} style={{ marginRight: '6px' }} />
            Your Impact
          </div>
          <h2>See What Your Donation Provides</h2>
          <p>Every dollar is tied directly to a real outcome. Here is exactly how your generosity builds self-reliance.</p>
        </div>

        <div className="impact-bento">
          {/* Large Bento Card ($100 Community Garden Setup) */}
          <div className="impact-card bento-large reveal">
            <div className="bento-text">
              <div className="impact-badge-row">
                <span className="impact-amount">$100</span>
                <span className="impact-tag">Community Builder</span>
              </div>
              <h3>Community Garden Setup</h3>
              <p>Funds gravity-drip irrigation tubes and drought-tolerant seeds for a community garden feeding 15 families year-round. This establishes food security and sustainable agricultural practices.</p>
              <div className="impact-feature-icon-row">
                <div className="impact-icon-bg">
                  <Leaf size={28} className="card-icon-svg" />
                </div>
                <span className="impact-icon-label">Sustainable Agriculture</span>
              </div>
            </div>
            <div className="bento-media" style={{ backgroundImage: `url(${communityPaths.src})` }}>
              <div className="bento-media-overlay"></div>
            </div>
          </div>

          {/* Small Bento Card ($25 3 Months Clean Water) */}
          <div className="impact-card bento-small reveal" style={{ transitionDelay: '150ms' }}>
            <div className="impact-header-small">
              <div className="impact-icon-bg">
                <Droplet size={24} className="card-icon-svg" />
              </div>
              <span className="impact-amount">$25</span>
            </div>
            <h3>3 Months Clean Water</h3>
            <p>Provides safe drinking water for one family for an entire quarter through community well maintenance and filter replacements.</p>
          </div>

          {/* Small Bento Card ($50 School Sanitation Kit) */}
          <div className="impact-card bento-small reveal" style={{ transitionDelay: '300ms' }}>
            <div className="impact-header-small">
              <div className="impact-icon-bg">
                <School size={24} className="card-icon-svg" />
              </div>
              <span className="impact-amount">$50</span>
            </div>
            <h3>School Sanitation Kit</h3>
            <p>Installs a handwashing station and hygiene supplies at a local primary school serving over 200 children.</p>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .impact-bento {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-template-rows: auto auto;
          gap: 28px;
        }

        .impact-card {
          background: var(--white);
          border: 1px solid rgba(15, 27, 45, 0.08);
          border-radius: var(--radius-xl);
          padding: 40px;
          transition: var(--transition);
          box-shadow: var(--shadow-lg);
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .impact-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 45px 50px -12px rgba(15, 27, 45, 0.16);
          border-color: rgba(0, 180, 197, 0.2);
        }

        /* Large Bento Style */
        .bento-large {
          grid-column: 1 / 3;
          grid-row: 1 / 3;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 32px;
          padding: 0; /* Padding handled by child grids */
        }

        .bento-text {
          padding: 48px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .bento-media {
          background-size: cover;
          background-position: center;
          position: relative;
          height: 100%;
          min-height: 320px;
        }

        .bento-media-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, var(--white) 0%, transparent 100%);
        }

        /* Responsive handle for bento media overlay */
        @media (max-width: 1024px) {
          .bento-media-overlay {
            background: linear-gradient(180deg, var(--white) 0%, transparent 100%);
          }
        }

        .impact-badge-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }

        .impact-tag {
          font-size: 12px;
          font-weight: 700;
          color: var(--teal);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .impact-feature-icon-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 24px;
        }

        .impact-icon-label {
          font-size: 14px;
          font-weight: 600;
          color: var(--navy-mid);
        }

        /* Small Bento Style */
        .bento-small {
          grid-column: 3 / 4;
          padding: 40px;
        }

        .impact-header-small {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          margin-bottom: 28px;
        }

        .impact-icon-bg {
          width: 56px;
          height: 56px;
          border-radius: 14px;
          background: var(--teal-muted);
          color: var(--teal);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
        }

        .impact-card:hover .impact-icon-bg {
          background: var(--teal);
          color: var(--white);
          transform: scale(1.05);
        }

        .impact-amount {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: var(--navy);
          color: var(--white);
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 20px;
          padding: 6px 16px;
          border-radius: 10px;
        }

        .impact-card h3 {
          font-size: 24px;
          margin-bottom: 12px;
          color: var(--navy);
          font-weight: 800;
        }

        .impact-card p {
          font-size: 15px;
          color: var(--text-muted);
          line-height: 1.65;
        }

        /* Responsive viewport rules */
        @media (max-width: 1024px) {
          .impact-bento {
            grid-template-columns: 1fr;
            grid-template-rows: auto;
          }
          .bento-large {
            grid-column: 1 / -1;
            grid-row: auto;
            grid-template-columns: 1fr;
            gap: 0;
          }
          .bento-text {
            padding: 32px;
          }
          .bento-media {
            height: 240px;
            min-height: 200px;
          }
          .bento-small {
            grid-column: 1 / -1;
            padding: 32px;
          }
        }
      ` }} />
    </section>
  );
}
