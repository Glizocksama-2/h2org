import React, { useState, useEffect } from 'react';
import { Mail, X, Check, ArrowRight } from 'lucide-react';

export default function StickySubscribeBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  useEffect(() => {
    const handleScroll = () => {
      if (isDismissed) return;
      
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercentage = (window.scrollY / scrollHeight) * 100;
      
      if (scrollPercentage > 25) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDismissed]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    
    // Simulate API request
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      // Keep visible for a moment then fade out
      setTimeout(() => {
        setIsVisible(false);
        setIsDismissed(true);
      }, 3000);
    }, 1200);
  };

  if (isDismissed || !isVisible) return null;

  return (
    <div className={`subscribe-bar ${isVisible ? 'slide-up' : ''}`}>
      <div className="subscribe-bar-inner">
        <button className="subscribe-close" onClick={() => { setIsVisible(false); setIsDismissed(true); }} aria-label="Dismiss banner">
          <X size={18} />
        </button>

        <div className="subscribe-content">
          <span className="subscribe-badge">NEW</span>
          <p className="subscribe-title">Get our monthly <strong>"From the Field"</strong> newsletter</p>
          <p className="subscribe-desc">Stay updated on our wells, solar pumps, and impact reports.</p>
        </div>

        {status === 'success' ? (
          <div className="subscribe-success">
            <div className="success-icon"><Check size={16} /></div>
            <span>Thanks for subscribing! Check your inbox soon.</span>
          </div>
        ) : (
          <form className="subscribe-form" onSubmit={handleSubmit}>
            <div className="subscribe-input-wrap">
              <Mail size={16} className="subscribe-mail-icon" />
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
                disabled={status === 'loading'}
              />
            </div>
            <button type="submit" className="btn btn-accent subscribe-btn" disabled={status === 'loading'}>
              {status === 'loading' ? 'Joining...' : 'Subscribe'}
              <ArrowRight size={16} />
            </button>
          </form>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .subscribe-bar {
          position: fixed;
          bottom: 24px;
          left: 24px;
          right: 24px;
          background: var(--navy-mid);
          color: var(--white);
          border-radius: var(--radius-lg);
          border: 1px solid rgba(0, 180, 197, 0.15);
          padding: 16px 24px;
          box-shadow: var(--shadow-lg);
          z-index: 1500;
          transform: translateY(150%);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .subscribe-bar.slide-up {
          transform: translateY(0);
        }

        .subscribe-bar-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          position: relative;
        }

        .subscribe-close {
          position: absolute;
          top: -4px;
          right: -12px;
          color: rgba(255, 255, 255, 0.5);
          transition: var(--transition);
          padding: 4px;
          border-radius: 50%;
        }

        .subscribe-close:hover {
          color: var(--white);
          background: rgba(255, 255, 255, 0.1);
        }

        .subscribe-content {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        .subscribe-badge {
          background: var(--teal-muted);
          color: var(--teal-glow);
          font-size: 10px;
          font-weight: 800;
          padding: 2px 6px;
          border-radius: 4px;
          letter-spacing: 0.5px;
        }

        .subscribe-title {
          font-family: 'Outfit', sans-serif;
          font-size: 15px;
          margin: 0;
          color: var(--white);
        }

        .subscribe-desc {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.7);
          margin: 0;
        }

        .subscribe-form {
          display: flex;
          gap: 12px;
          align-items: center;
          flex-grow: 1;
          max-width: 480px;
        }

        .subscribe-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
          flex-grow: 1;
        }

        .subscribe-mail-icon {
          position: absolute;
          left: 12px;
          color: rgba(255, 255, 255, 0.5);
        }

        .subscribe-input-wrap input {
          width: 100%;
          background: rgba(255, 255, 255, 0.08);
          border: 1.5px solid rgba(255, 255, 255, 0.15);
          border-radius: var(--radius-md);
          padding: 10px 12px 10px 38px;
          font-size: 14px;
          color: var(--white);
          outline: none;
          font-family: inherit;
          transition: var(--transition);
        }

        .subscribe-input-wrap input:focus {
          border-color: var(--teal);
          background: rgba(255, 255, 255, 0.12);
        }

        .subscribe-btn {
          padding: 10px 20px;
          font-size: 14px;
          white-space: nowrap;
          border-radius: var(--radius-md);
        }

        .subscribe-success {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: var(--teal-glow);
        }

        .success-icon {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: rgba(94, 238, 245, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @media (max-width: 1024px) {
          .subscribe-bar-inner {
            flex-direction: column;
            align-items: stretch;
            gap: 16px;
            padding-right: 16px;
          }
          
          .subscribe-content {
            flex-wrap: wrap;
            gap: 8px;
          }
          
          .subscribe-desc {
            width: 100%;
          }
          
          .subscribe-form {
            max-width: 100%;
          }

          .subscribe-close {
            top: -8px;
            right: -8px;
          }
        }
      ` }} />
    </div>
  );
}
