import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ArrowDown, Droplet } from 'lucide-react';
import { getOptimizedPaths } from './imageUtils';

const solarPanelsPaths = getOptimizedPaths('/optimized-images/solar_panels');

function StatCounter({ target, suffix = '', label }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
      const observer = new IntersectionObserver((entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const duration = 1500;
          const startTime = performance.now();

          const animate = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            // Easing out quadratic
            const easeProgress = progress * (2 - progress);
            const currentCount = Math.floor(easeProgress * target);

            setCount(currentCount);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(animate);
        }
      }, { threshold: 0.1 });

      const currentElement = elementRef.current;
      if (currentElement) {
        observer.observe(currentElement);
      }

      return () => {
        if (currentElement) observer.disconnect();
      };
    }, [target]);

  return (
    <div className="hero-stat" ref={elementRef}>
      <div className="hero-stat-num">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="hero-stat-label">{label}</div>
    </div>
  );
}

export default function Hero() {
  return (
    <div className="hero-container" id="home">
      <section className="hero">
              <div className="hero-bg" style={{ backgroundImage: `url(${solarPanelsPaths.src})` }}></div>
        <div className="hero-content">
          <div className="hero-badge animate-fade-in-up">
            <Droplet size={14} fill="currentColor" style={{ marginRight: '6px' }} />
            Clean Water Changes Everything
          </div>
          <h1 className="animate-fade-in-up">
            Bringing <span className="highlight">Safe Water</span> & Energy to Rural Kenya
          </h1>
          <p className="hero-desc animate-fade-in-up">
            We build solar-powered boreholes, classroom water tanks, and community gardens that empower families. Every dollar you donate creates a direct, sustainable footprint of hope.
          </p>
          <div className="hero-actions animate-fade-in-up">
            <a href="#donate" className="btn btn-primary">
              <span>Donate Now</span>
              <ArrowRight size={18} />
            </a>
            <a href="#projects" className="btn btn-outline-dark">
              <span>See Our Impact</span>
              <ArrowDown size={18} />
            </a>
          </div>
        </div>
      </section>

      <div className="hero-stats">
        <StatCounter target={12847} label="People Served" />
        <StatCounter target={47} label="Wells Built" />
        <StatCounter target={23} label="Communities Reached" />
        <StatCounter target={98} suffix="%" label="Funds to Programs" />
      </div>      <style dangerouslySetInnerHTML={{ __html: `
        .hero-container {
          position: relative;
          background: var(--navy);
        }

        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background-position: center;
          background-size: cover;
          background-repeat: no-repeat;
          filter: brightness(0.24); /* Darker for better contrast */
          transform: scale(1.03);
        }

        .hero::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(15, 27, 45, 0.95) 0%,
            rgba(15, 27, 45, 0.6) 50%,
            rgba(0, 180, 197, 0.15) 100%
          );
          pointer-events: none;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
          padding: 160px 24px 120px;
          text-align: left;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--teal-muted);
          border: 1px solid rgba(0, 180, 197, 0.2);
          color: var(--teal-glow);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          padding: 8px 18px;
          border-radius: 30px;
          margin-bottom: 28px;
        }

        .hero h1 {
          font-size: clamp(38px, 6.5vw, 68px);
          color: var(--white);
          max-width: 820px;
          margin-bottom: 24px;
          letter-spacing: -0.025em;
          font-weight: 800;
          line-height: 1.1;
        }

        .hero h1 .highlight {
          background: linear-gradient(135deg, var(--teal-glow), var(--teal));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-desc {
          font-size: clamp(16px, 2.5vw, 19px);
          color: rgba(255, 255, 255, 0.85);
          max-width: 580px;
          margin-bottom: 40px;
          line-height: 1.65;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .hero-stats {
          position: relative;
          z-index: 20;
          display: flex;
          gap: 1px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-xl);
          border: 1px solid rgba(255, 255, 255, 0.08);
          overflow: hidden;
          max-width: 900px;
          margin: 0 auto;
          transform: translateY(-50%);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow: var(--shadow-lg);
        }

        .hero-stat {
          flex: 1;
          text-align: center;
          padding: 32px 20px;
          background: rgba(15, 27, 45, 0.8);
          transition: var(--transition);
        }

        .hero-stat:hover {
          background: rgba(27, 43, 75, 0.85);
        }

        .hero-stat-num {
          font-family: 'Outfit', sans-serif;
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          color: var(--teal-glow);
          line-height: 1;
          margin-bottom: 8px;
        }

        .hero-stat-label {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.7);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        @media (max-width: 768px) {
          .hero {
            min-height: auto;
          }
          .hero-content {
            padding: 120px 20px 80px;
          }
          .hero-stats {
            flex-direction: column;
            transform: translateY(-24px);
            margin: 0 20px;
          }
          .hero-stat {
            padding: 20px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          }
          .hero-stat:last-child {
            border-bottom: none;
          }
        }
      ` }} />
    </div>
  );
}
