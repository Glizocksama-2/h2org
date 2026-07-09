import React, { useEffect } from 'react';
import { X, Mail, Lock, LogIn, ArrowRight } from 'lucide-react';

export default function SocialLoginModal({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>
        
        <div className="modal-header">
          <h2>Welcome Back</h2>
          <p>Join the H2Org community to track your impact, manage recurring donations, and get direct field updates.</p>
        </div>

        <div className="social-buttons">
          <button className="social-btn google" onClick={() => alert('Signing in with Google... (mockup integration)')}>
            <span>Continue with Google</span>
          </button>
          
          <button className="social-btn facebook" onClick={() => alert('Signing in with Facebook... (mockup integration)')}>
            <span>Continue with Facebook</span>
          </button>

          <button className="social-btn apple" onClick={() => alert('Signing in with Apple... (mockup integration)')}>
            <span>Continue with Apple</span>
          </button>
        </div>

        <div className="modal-divider">
          <span>or continue with email</span>
        </div>

        <form className="modal-form" onSubmit={(e) => { e.preventDefault(); alert('Logging in with email...'); onClose(); }}>
          <div className="modal-field">
            <label htmlFor="modal-email">Email Address</label>
            <div className="input-wrap">
              <Mail size={18} className="input-icon" />
              <input type="email" id="modal-email" placeholder="you@example.com" required />
            </div>
          </div>

          <div className="modal-field">
            <label htmlFor="modal-password">Password</label>
            <div className="input-wrap">
              <Lock size={18} className="input-icon" />
              <input type="password" id="modal-password" placeholder="••••••••" required />
            </div>
          </div>

          <button type="submit" className="btn btn-primary modal-submit">
            <span>Log In</span>
            <LogIn size={18} />
          </button>
        </form>

        <div className="modal-footer">
          <p>Don't have an account? <a href="#donate" onClick={() => { onClose(); }} style={{ color: 'var(--teal)', fontWeight: '600' }}>Donate to register</a></p>
        </div>
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 27, 45, 0.6);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          animation: fadeIn 0.3s ease;
        }

        .modal-content {
          background: var(--white);
          border: 1px solid rgba(15, 27, 45, 0.08);
          border-radius: var(--radius-xl);
          width: 100%;
          max-width: 460px;
          padding: 40px;
          position: relative;
          box-shadow: var(--shadow-lg);
          animation: scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .modal-close {
          position: absolute;
          top: 24px;
          right: 24px;
          color: var(--text-muted);
          transition: var(--transition);
          padding: 4px;
          border-radius: 50%;
        }

        .modal-close:hover {
          color: var(--navy);
          background: var(--teal-muted);
        }

        .modal-header {
          text-align: center;
          margin-bottom: 28px;
        }

        .modal-header h2 {
          font-size: 28px;
          margin-bottom: 8px;
          color: var(--navy);
          font-weight: 800;
        }

        .modal-header p {
          font-size: 14.5px;
          color: var(--text-muted);
          line-height: 1.6;
        }

        .social-buttons {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
        }

        .social-btn {
          width: 100%;
          padding: 12px 20px;
          border-radius: var(--radius-md);
          font-size: 14px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          border: 1px solid var(--gray-200);
          transition: var(--transition);
          background: var(--white);
          color: var(--text);
        }

        .social-btn:hover {
          background: var(--off-white);
          border-color: var(--teal);
          transform: translateY(-1px);
        }

        .modal-divider {
          text-align: center;
          position: relative;
          margin-bottom: 24px;
        }

        .modal-divider::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          width: 100%;
          height: 1px;
          background: var(--gray-200);
          z-index: 1;
        }

        .modal-divider span {
          background: var(--white);
          padding: 0 12px;
          font-size: 12px;
          color: var(--text-muted);
          position: relative;
          z-index: 2;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .modal-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .modal-field label {
          font-size: 13px;
          font-weight: 600;
          color: var(--navy);
        }

        .input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          color: var(--text-muted);
        }

        .input-wrap input {
          width: 100%;
          padding: 12px 14px 12px 42px;
          border-radius: var(--radius-md);
          border: 2px solid var(--gray-200);
          font-size: 14px;
          font-family: inherit;
          color: var(--text);
          outline: none;
          transition: var(--transition);
        }

        .input-wrap input:focus {
          border-color: var(--teal);
          box-shadow: 0 0 0 3px rgba(0, 180, 197, 0.1);
        }

        .modal-submit {
          margin-top: 8px;
          width: 100%;
        }

        .modal-footer {
          text-align: center;
          margin-top: 24px;
          font-size: 13px;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
}
