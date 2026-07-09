import React, { useState } from 'react';
import { Heart, ShieldCheck, CheckCircle2 } from 'lucide-react';

const amounts = [
  { value: 25, impact: '3 months water for 1 family' },
  { value: 50, impact: 'School sanitation kit' },
  { value: 100, impact: 'Community garden setup' },
  { value: 250, impact: 'Borehole maintenance' },
  { value: 500, impact: 'Fund a well repair' },
  { value: 1000, impact: 'Sponsor a new well' },
];

export default function DonateForm() {
  const [frequency, setFrequency] = useState('monthly'); // monthly | onetime
  const [selectedAmount, setSelectedAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');
  const [coverFee, setCoverFee] = useState(true);
  const [status, setStatus] = useState('idle'); // idle | success

  const handleSelectAmount = (val) => {
    setSelectedAmount(val);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    setCustomAmount(val);
    if (val) {
      setSelectedAmount(parseInt(val));
    } else {
      setSelectedAmount(0);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedAmount <= 0) {
      alert('Please select or enter a donation amount.');
      return;
    }
    setStatus('success');
  };

  const processingFee = coverFee ? (selectedAmount * 0.035).toFixed(2) : 0;
  const totalAmount = selectedAmount + parseFloat(processingFee);

  if (status === 'success') {
    return (
      <div className="donate-success-card animate-fade-in-up">
        <div className="success-icon-large">
          <Heart size={64} fill="var(--teal)" style={{ color: 'var(--teal)', margin: '0 auto' }} />
        </div>
        <h2>Thank You For Your Heart!</h2>
        <p className="success-intro">Your donation of <strong>${selectedAmount} {frequency === 'monthly' ? '/ month' : ''}</strong> will change lives directly.</p>
        <div className="success-receipt">
          <div className="receipt-row">
            <span>Donation Frequency</span>
            <span>{frequency === 'monthly' ? 'Monthly Partner' : 'One-Time'}</span>
          </div>
          <div className="receipt-row">
            <span>Base Amount</span>
            <span>${selectedAmount.toFixed(2)}</span>
          </div>
          {coverFee && (
            <div className="receipt-row">
              <span>Covered Processing Fee (3.5%)</span>
              <span>${processingFee}</span>
            </div>
          )}
          <div className="receipt-row receipt-total">
            <span>Total Charged</span>
            <span>${totalAmount.toFixed(2)}</span>
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => setStatus('idle')} style={{ width: '100%' }}>
          Make Another Donation
        </button>
      </div>
    );
  }

  return (
    <section className="section section-cream" id="donate">
      <div className="container">
        <div className="donate-wrap">
          
          <div className="donate-info">
            <div className="section-label">
              <Heart size={12} fill="currentColor" style={{ marginRight: '6px' }} />
              Empower Communities
            </div>
            <h2>Your Support Builds Sustainable Futures</h2>
            <p>
              98% of every dollar goes directly to rural water and farming programs. We combine strict financial transparency with GPS-tracked projects to ensure your support reaches the ground.
            </p>
            
            <ul className="donate-trust-list">
              <li>
                <div className="trust-icon-box"><CheckCircle2 size={16} /></div>
                <span>98% of funds go directly to programs</span>
              </li>
              <li>
                <div className="trust-icon-box"><CheckCircle2 size={16} /></div>
                <span>GPS-tracked projects with quarterly photo updates</span>
              </li>
              <li>
                <div className="trust-icon-box"><CheckCircle2 size={16} /></div>
                <span>Secure payment via licensed processor (Pesapal)</span>
              </li>
              <li>
                <div className="trust-icon-box"><CheckCircle2 size={16} /></div>
                <span>Tax-exempt sponsorship for US donors in process</span>
              </li>
            </ul>

            <div className="donate-testimonial">
              <p>
                "I love how transparent H2Org is. Getting a GPS coordinate and photographic updates of the well in Kajiado made our church feel connected to our impact."
              </p>
              <div className="donate-testimonial-author">— Sarah M., Monthly Donor, Oregon</div>
            </div>
          </div>

          <div className="donate-form-card">
            <h3>Choose Your Impact</h3>
            
            {/* Social Logins inside Donate Form */}
            <div className="donate-social-login">
              <span className="social-login-title">Quick checkout with:</span>
              <div className="social-login-row">
                <button className="form-social-btn" onClick={() => alert('Quick donate with Google Pay... (mockup)')}>
                  <span>Google Pay</span>
                </button>
                <button className="form-social-btn" onClick={() => alert('Quick checkout with Facebook... (mockup)')}>
                  <span>Facebook</span>
                </button>
              </div>
              <div className="form-or-divider"><span>or select amount</span></div>
            </div>

            {/* Frequency Selector */}
            <div className="donate-frequency">
              <button 
                className={frequency === 'monthly' ? 'active' : ''} 
                onClick={() => setFrequency('monthly')}
              >
                Monthly
              </button>
              <button 
                className={frequency === 'onetime' ? 'active' : ''} 
                onClick={() => setFrequency('onetime')}
              >
                One-Time
              </button>
            </div>

            {/* Amounts Grid */}
            <div className="donate-amounts">
              {amounts.map((amt) => (
                <button
                  key={amt.value}
                  type="button"
                  className={`donate-amount-btn ${selectedAmount === amt.value && !customAmount ? 'selected' : ''}`}
                  onClick={() => handleSelectAmount(amt.value)}
                >
                  <span className="amount-num">${amt.value}</span>
                  <span className="amount-impact">{amt.impact}</span>
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <div className="custom-amount-field">
              <span className="currency-symbol">$</span>
              <input 
                type="text" 
                placeholder="Or enter custom amount ($)"
                value={customAmount}
                onChange={handleCustomAmountChange}
              />
            </div>

            {/* Cover Fee */}
            <label className="cover-fee-checkbox">
              <input 
                type="checkbox" 
                checked={coverFee}
                onChange={(e) => setCoverFee(e.target.checked)}
              />
              <span>
                Cover the 3.5% processing fee of <strong>${(selectedAmount * 0.035).toFixed(2)}</strong> so 100% of my gift goes directly to the field.
              </span>
            </label>

            {/* Submit */}
            <button className="btn btn-accent btn-donate-submit" onClick={handleSubmit}>
              <Heart size={18} fill="currentColor" />
              <span>Donate ${totalAmount.toFixed(2)} {frequency === 'monthly' ? 'Monthly' : 'Now'}</span>
            </button>

            <div className="donate-secure">
              <ShieldCheck size={14} />
              <span>SSL Secured & Encrypted · Powered by Pesapal</span>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .donate-wrap {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 60px;
          align-items: start;
        }

        .donate-info h2 {
          font-size: clamp(28px, 4vw, 38px);
          margin-bottom: 20px;
          color: var(--navy);
        }

        .donate-info > p {
          font-size: 16px;
          color: var(--text);
          margin-bottom: 32px;
          line-height: 1.65;
        }

        .donate-trust-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 32px;
        }

        .donate-trust-list li {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 15px;
          color: var(--text);
        }

        .trust-icon-box {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: var(--teal-muted);
          color: var(--teal);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .donate-testimonial {
          background: var(--white);
          border: 1px solid rgba(15, 27, 45, 0.08);
          border-radius: var(--radius-md);
          padding: 24px;
          box-shadow: var(--shadow-sm);
        }

        .donate-testimonial p {
          font-size: 14.5px;
          color: var(--text-muted);
          font-style: italic;
          line-height: 1.65;
          margin-bottom: 12px;
        }

        .donate-testimonial-author {
          font-size: 13.5px;
          font-weight: 700;
          color: var(--teal);
        }

        .donate-form-card, .donate-success-card {
          background: var(--white);
          border: 1px solid rgba(15, 27, 45, 0.08);
          border-radius: var(--radius-xl);
          padding: 40px;
          box-shadow: var(--shadow-lg);
        }

        .donate-form-card h3 {
          font-size: 22px;
          text-align: center;
          margin-bottom: 24px;
          color: var(--navy);
          font-weight: 800;
        }

        .donate-social-login {
          margin-bottom: 24px;
          text-align: center;
        }

        .social-login-title {
          font-size: 12px;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
          letter-spacing: 0.5px;
          display: block;
          margin-bottom: 10px;
        }

        .social-login-row {
          display: flex;
          gap: 10px;
        }

        .form-social-btn {
          flex: 1;
          border: 1px solid var(--gray-200);
          padding: 10px;
          border-radius: var(--radius-md);
          font-size: 13px;
          font-weight: 700;
          color: var(--text);
          transition: var(--transition);
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--white);
        }

        .form-social-btn:hover {
          background: var(--off-white);
          border-color: var(--teal);
        }

        .form-or-divider {
          text-align: center;
          position: relative;
          margin-top: 18px;
          margin-bottom: 10px;
        }

        .form-or-divider::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          width: 100%;
          height: 1px;
          background: var(--gray-200);
          z-index: 1;
        }

        .form-or-divider span {
          background: var(--white);
          padding: 0 10px;
          font-size: 11px;
          color: var(--text-muted);
          position: relative;
          z-index: 2;
          text-transform: uppercase;
        }

        .donate-frequency {
          display: flex;
          background: var(--off-white);
          border-radius: var(--radius-md);
          padding: 4px;
          margin-bottom: 24px;
          border: 1px solid var(--gray-200);
        }

        .donate-frequency button {
          flex: 1;
          padding: 12px;
          border-radius: 10px;
          font-size: 14.5px;
          font-weight: 700;
          color: var(--text-muted);
          transition: var(--transition);
        }

        .donate-frequency button.active {
          background: var(--teal);
          color: var(--white);
          box-shadow: 0 4px 10px rgba(0, 180, 197, 0.2);
        }

        .donate-amounts {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-bottom: 20px;
        }

        .donate-amount-btn {
          background: var(--white);
          border: 2px solid var(--gray-200);
          border-radius: var(--radius-md);
          padding: 16px 8px;
          text-align: center;
          transition: var(--transition);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }

        .donate-amount-btn:hover, .donate-amount-btn.selected {
          border-color: var(--teal);
          background: var(--teal-muted);
        }

        .amount-num {
          font-family: 'Outfit', sans-serif;
          font-size: 22px;
          font-weight: 800;
          color: var(--navy);
        }

        .amount-impact {
          font-size: 10.5px;
          color: var(--text-muted);
          line-height: 1.2;
        }

        .donate-amount-btn.selected .amount-impact {
          color: var(--teal-dark);
          font-weight: 600;
        }

        .custom-amount-field {
          position: relative;
          display: flex;
          align-items: center;
          margin-bottom: 20px;
        }

        .currency-symbol {
          position: absolute;
          left: 16px;
          font-weight: 700;
          color: var(--navy);
          font-size: 18px;
        }

        .custom-amount-field input {
          width: 100%;
          padding: 14px 16px 14px 36px;
          border-radius: var(--radius-md);
          border: 2px solid var(--gray-200);
          font-size: 15px;
          font-family: inherit;
          outline: none;
          color: var(--text);
          transition: var(--transition);
        }

        .custom-amount-field input:focus {
          border-color: var(--teal);
          box-shadow: 0 0 0 3px rgba(0, 180, 197, 0.1);
        }

        .cover-fee-checkbox {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 14px 16px;
          background: var(--teal-muted);
          border-radius: var(--radius-md);
          margin-bottom: 24px;
          font-size: 12.5px;
          color: var(--text);
          cursor: pointer;
          border: 1px dashed rgba(0, 180, 197, 0.3);
        }

        .cover-fee-checkbox input {
          margin-top: 3px;
          accent-color: var(--teal);
          width: 16px;
          height: 16px;
        }

        .btn-donate-submit {
          width: 100%;
          padding: 16px;
          font-size: 18px;
          border-radius: var(--radius-md);
        }

        .donate-secure {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 16px;
        }

        /* Success Card Styles */
        .donate-success-card {
          text-align: center;
          max-width: 500px;
          margin: 0 auto;
        }

        .success-icon-large {
          font-size: 64px;
          margin-bottom: 20px;
          animation: scaleIn 0.5s ease;
        }

        .donate-success-card h2 {
          font-size: 28px;
          color: var(--navy);
          margin-bottom: 12px;
          font-weight: 800;
        }

        .success-intro {
          font-size: 15px;
          color: var(--text-muted);
          margin-bottom: 30px;
        }

        .success-receipt {
          background: var(--off-white);
          border-radius: var(--radius-md);
          padding: 20px;
          border: 1px solid var(--gray-200);
          margin-bottom: 30px;
          text-align: left;
        }

        .receipt-row {
          display: flex;
          justify-content: space-between;
          font-size: 13.5px;
          padding: 8px 0;
          border-bottom: 1px solid rgba(15, 27, 45, 0.06);
          color: var(--text);
        }

        .receipt-row:last-child {
          border-bottom: none;
        }

        .receipt-total {
          font-weight: 700;
          font-size: 15px;
          color: var(--navy);
          padding-top: 12px;
        }

        @media (max-width: 1024px) {
          .donate-wrap {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
      `}</style>
    </section>
  );
}
