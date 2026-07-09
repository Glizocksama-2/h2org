import React, { useState, useEffect } from 'react';
import { Menu, X, LogIn, Droplet } from 'lucide-react';

export default function Navbar({ onOpenLogin }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`nav ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#" className="nav-logo">
          <div className="nav-logo-icon">
            <Droplet size={20} fill="currentColor" />
          </div>
          <div className="nav-logo-text">H2<span>Org</span></div>
        </a>

        {/* Desktop Links */}
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#donate">Donate</a></li>
          <li><a href="#contact">Contact</a></li>
          <li>
            <button className="nav-link-btn" onClick={onOpenLogin}>
              <LogIn size={15} />
              <span>Sign In</span>
            </button>
          </li>
          <li><a href="#donate" className="nav-cta">Give Now</a></li>
        </ul>

        {/* Mobile Toggle */}
        <button 
          className="nav-mobile-toggle" 
          onClick={() => setIsMobileOpen(!isMobileOpen)} 
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <div className={`nav-mobile-panel ${isMobileOpen ? 'open' : ''}`}>
        <ul className="nav-mobile-links">
          <li><a href="#about" onClick={() => setIsMobileOpen(false)}>About</a></li>
          <li><a href="#projects" onClick={() => setIsMobileOpen(false)}>Projects</a></li>
          <li><a href="#gallery" onClick={() => setIsMobileOpen(false)}>Gallery</a></li>
          <li><a href="#donate" onClick={() => setIsMobileOpen(false)}>Donate</a></li>
          <li><a href="#contact" onClick={() => setIsMobileOpen(false)}>Contact</a></li>
          <li>
            <button className="nav-mobile-btn" onClick={() => { setIsMobileOpen(false); onOpenLogin(); }}>
              <LogIn size={18} />
              <span>Sign In</span>
            </button>
          </li>
          <li>
            <a href="#donate" className="nav-cta-mobile" onClick={() => setIsMobileOpen(false)}>
              Give Now
            </a>
          </li>
        </ul>
      </div>      <style dangerouslySetInnerHTML={{ __html: `
        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 0 24px;
          background: transparent;
          transition: var(--transition);
          border-bottom: 1.5px solid transparent;
        }

        .nav.scrolled {
          background: rgba(15, 27, 45, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow: var(--shadow-md);
          border-color: rgba(0, 180, 197, 0.15);
        }

        .nav-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 76px;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--white);
        }

        .nav-logo-icon {
          width: 38px;
          height: 38px;
          background: linear-gradient(135deg, var(--teal), var(--teal-dark));
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          box-shadow: 0 4px 10px rgba(0, 180, 197, 0.3);
        }

        .nav-logo-text {
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 22px;
          letter-spacing: -0.5px;
          color: var(--white);
        }

        .nav-logo-text span {
          color: var(--teal-glow);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 8px;
          list-style: none;
        }

        .nav-links a, .nav-link-btn {
          color: rgba(255, 255, 255, 0.85);
          font-size: 14px;
          font-weight: 500;
          padding: 8px 16px;
          border-radius: var(--radius-sm);
          transition: var(--transition);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .nav-links a:hover, .nav-link-btn:hover {
          color: var(--white);
          background: rgba(255, 255, 255, 0.1);
        }

        .nav-cta {
          background: var(--teal) !important;
          color: var(--white) !important;
          font-weight: 700 !important;
          padding: 10px 22px !important;
          border-radius: var(--radius-md) !important;
          box-shadow: 0 4px 10px rgba(0, 180, 197, 0.2);
        }

        .nav-cta:hover {
          transform: translateY(-1px);
          background: var(--teal-dark) !important;
          box-shadow: 0 6px 16px rgba(0, 180, 197, 0.35) !important;
        }

        .nav-mobile-toggle {
          display: none;
          color: var(--white);
          padding: 6px;
          border-radius: 8px;
          transition: var(--transition);
        }

        .nav-mobile-toggle:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .nav-mobile-panel {
          position: fixed;
          top: 76px;
          left: 0;
          right: 0;
          background: var(--navy);
          border-bottom: 2px solid rgba(0, 180, 197, 0.2);
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .nav-mobile-panel.open {
          max-height: 380px;
        }

        .nav-mobile-links {
          list-style: none;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .nav-mobile-links a, .nav-mobile-btn {
          color: rgba(255, 255, 255, 0.85);
          font-size: 16px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 8px 0;
        }

        .nav-cta-mobile {
          background: var(--teal);
          color: var(--white) !important;
          text-align: center;
          justify-content: center;
          padding: 12px !important;
          border-radius: var(--radius-md);
        }

        @media (max-width: 1024px) {
          .nav-links {
            display: none;
          }
          .nav-mobile-toggle {
            display: block;
          }
        }
      ` }} />
    </nav>
  );
}
