import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const contactDetails = [
  {
    icon: <Mail size={18} />,
    title: 'Email Us',
    value: 'hello@h2org.org',
  },
  {
    icon: <Phone size={18} />,
    title: 'Call Us',
    value: '+254 700 123 456',
  },
  {
    icon: <MapPin size={18} />,
    title: 'Our Office',
    value: 'Westlands, Nairobi, Kenya',
  },
  {
    icon: <Clock size={18} />,
    title: 'Working Hours',
    value: 'Mon–Fri, 8:00 AM – 5:00 PM (EAT)',
  },
];

export default function ContactForm() {
  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for reaching out, ${formState.firstName}! We will respond within 24 hours.`);
    setFormState({
      firstName: '',
      lastName: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.id]: e.target.value });
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header">
          <div className="section-label">
            <Mail size={12} style={{ marginRight: '6px' }} />
            Contact Us
          </div>
          <h2>We'd Love to Hear From You</h2>
          <p>Have questions about a project, donating, or our partnerships? Drop us a line.</p>
        </div>

        <div className="contact-grid">
          
          <div className="contact-info-card">
            <h3>Get In Touch</h3>
            <p>Our Nairobi-based administration team typically responds within one business day.</p>
            
            <div className="contact-details-list">
              {contactDetails.map((detail, idx) => (
                <div key={idx} className="contact-detail-item">
                  <div className="detail-icon-box">{detail.icon}</div>
                  <div className="detail-text">
                    <h4>{detail.title}</h4>
                    <p>{detail.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input 
                  type="text" 
                  id="firstName" 
                  placeholder="John" 
                  value={formState.firstName}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input 
                  type="text" 
                  id="lastName" 
                  placeholder="Doe" 
                  value={formState.lastName}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                placeholder="john@example.com" 
                value={formState.email}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input 
                type="text" 
                id="subject" 
                placeholder="How can we help you?" 
                value={formState.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                placeholder="Tell us about your project or enquiry..." 
                value={formState.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-submit">
              <span>Send Message</span>
              <Send size={16} />
            </button>
          </form>

        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 60px;
        }

        .contact-info-card {
          background: var(--off-white);
          border: 1px solid rgba(15, 27, 45, 0.08);
          border-radius: var(--radius-xl);
          padding: 40px;
          box-shadow: var(--shadow-lg);
        }

        .contact-info-card h3 {
          font-size: 24px;
          margin-bottom: 8px;
          color: var(--navy);
          font-weight: 800;
        }

        .contact-info-card > p {
          font-size: 14.5px;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 32px;
        }

        .contact-details-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .contact-detail-item {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .detail-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: var(--teal-muted);
          color: var(--teal);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .detail-text h4 {
          font-size: 14px;
          font-weight: 700;
          color: var(--navy);
          margin-bottom: 2px;
        }

        .detail-text p {
          font-size: 14px;
          color: var(--text);
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .contact-form-row {
          display: flex;
          gap: 20px;
        }

        .form-group {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-group label {
          font-size: 13px;
          font-weight: 700;
          color: var(--navy);
        }

        .form-group input, .form-group textarea {
          width: 100%;
          padding: 14px 16px;
          border: 2px solid var(--gray-200);
          border-radius: var(--radius-md);
          font-size: 15px;
          color: var(--text);
          background: var(--white);
          outline: none;
          font-family: inherit;
          transition: var(--transition);
        }

        .form-group input:focus, .form-group textarea:focus {
          border-color: var(--teal);
          box-shadow: 0 0 0 3px rgba(0, 180, 197, 0.1);
        }

        .form-group textarea {
          min-height: 140px;
          resize: vertical;
        }

        .btn-submit {
          align-self: flex-start;
          padding: 14px 28px;
        }

        @media (max-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        @media (max-width: 768px) {
          .contact-form-row {
            flex-direction: column;
            gap: 20px;
          }
        }
      ` }} />
    </section>
  );
}
