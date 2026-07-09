import React from 'react';
import { ArrowUpRight, Droplet, Lock, ShieldCheck, Globe } from 'lucide-react';


const socialLinks = [
  { 
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ), 
    href: 'https://www.facebook.com/FarmAfrica', 
    label: 'Facebook' 
  },
  { 
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
      </svg>
    ), 
    href: 'https://twitter.com/FarmAfrica', 
    label: 'Twitter' 
  },
  { 
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ), 
    href: 'https://www.instagram.com/farm_africa/', 
    label: 'Instagram' 
  },
  { 
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
      </svg>
    ), 
    href: 'https://www.youtube.com/FarmAfrica', 
    label: 'YouTube' 
  },
  { 
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ), 
    href: 'https://www.linkedin.com/company/farm-africa/', 
    label: 'LinkedIn' 
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        
        <div className="footer-grid">
          
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              <div className="footer-logo-icon">
                <Droplet size={18} fill="currentColor" />
              </div>
              <div className="footer-logo-text">H2<span>Org</span></div>
            </a>
            <p className="footer-desc">
              Empowering smallholder cooperatives and rural communities across Kenya with clean water, solar energy, and sustainable irrigation inputs.
            </p>
            <div className="footer-social-wrapper">
              <span className="social-header">Follow our updates:</span>
              <div className="footer-socials">
                {socialLinks.map((social, idx) => (
                  <a 
                    key={idx} 
                    href={social.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    aria-label={social.label}
                    className="social-icon-btn"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="footer-links-col">
            <h4>Organization</h4>
            <ul className="footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#projects">Our Projects</a></li>
              <li><a href="#gallery">Stories & Gallery</a></li>
              <li><a href="#">Annual Reports <ArrowUpRight size={12} className="link-arrow" /></a></li>
              <li><a href="#">Financials</a></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>Get Involved</h4>
            <ul className="footer-links">
              <li><a href="#donate">Donate Today</a></li>
              <li><a href="#">Volunteer</a></li>
              <li><a href="#">Corporate Giving</a></li>
              <li><a href="#">School Fundraising</a></li>
              <li><a href="#">Partner With Us</a></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>Legal</h4>
            <ul className="footer-links">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Donor Bill of Rights</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Cookie Settings</a></li>
              <li><a href="#">Data Protection Act (Kenya)</a></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} H2Org Foundation. Registered NGO, Kenya. All rights reserved.
          </p>
          <div className="footer-badges">
            <span className="compliance-badge">
              <Lock size={11} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              SSL Secured
            </span>
            <span className="compliance-badge">
              <ShieldCheck size={11} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              Cloudflare Protected
            </span>
            <span className="compliance-badge">
              <Globe size={11} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              Kenya Registered
            </span>
          </div>
        </div>

      </div>

      <style>{`
        .footer {
          background: var(--navy);
          color: rgba(255, 255, 255, 0.7);
          padding: 80px 0 40px;
          border-top: 2px solid rgba(0, 180, 197, 0.15);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 60px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--white);
          margin-bottom: 20px;
        }

        .footer-logo-icon {
          width: 36px;
          height: 36px;
          background: var(--teal);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
        }

        .footer-logo-text {
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 20px;
          letter-spacing: -0.5px;
          color: var(--white);
        }

        .footer-logo-text span {
          color: var(--teal-glow);
        }

        .footer-desc {
          font-size: 14px;
          line-height: 1.6;
          margin-bottom: 24px;
          max-width: 280px;
          color: rgba(255, 255, 255, 0.6);
        }

        .footer-social-wrapper {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .social-header {
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.4);
        }

        .footer-socials {
          display: flex;
          gap: 10px;
        }

        .social-icon-btn {
          width: 38px;
          height: 38px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
        }

        .social-icon-btn:hover {
          background: var(--teal);
          color: var(--white);
          border-color: var(--teal);
          transform: translateY(-2px);
        }

        .footer-links-col h4 {
          font-family: 'Outfit', sans-serif;
          color: var(--white);
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 24px;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-links a {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.6);
          transition: var(--transition);
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        .footer-links a:hover {
          color: var(--teal-glow);
          transform: translateX(2px);
        }

        .link-arrow {
          opacity: 0.5;
        }

        .footer-bottom {
          padding-top: 32px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 13.5px;
          color: rgba(255, 255, 255, 0.5);
        }

        .footer-badges {
          display: flex;
          gap: 12px;
        }

        .compliance-badge {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 600;
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
          }
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .footer-bottom {
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
