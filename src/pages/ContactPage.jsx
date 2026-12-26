import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import PageHero from '../components/PageHero';
import { BRAND } from '../data/gymData';

const INITIAL_CONTACT = {
  name: '',
  email: '',
  subject: 'Membership Enquiry',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_CONTACT);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitted(true);
    setForm(INITIAL_CONTACT);
  };

  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    'Hello SYD FITNESS, I have an enquiry regarding club membership.'
  )}`;

  return (
    <div>
      <PageHero
        eyebrow="Get In Touch"
        title="Contact"
        accent="SYD Fitness"
        subtitle="Questions about memberships, corporate wellness, or private coaching? Reach out to our concierge team."
      />

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', gap: 36 }}>
            <div className="luxury-card" style={{ padding: 34 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', marginBottom: 18 }}>
                Club Concierge (Demo)
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 28 }}>
                <div style={{ display: 'flex', gap: 14 }}>
                  <MapPin size={20} color="var(--gold)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 2 }}>Club Address</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                      {BRAND.address}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 14 }}>
                  <Phone size={20} color="var(--gold)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 2 }}>Phone</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                      {BRAND.phone}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 14 }}>
                  <Mail size={20} color="var(--gold)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 2 }}>Email</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                      {BRAND.email}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 14 }}>
                  <Clock size={20} color="var(--gold)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 2 }}>Opening Hours</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                      {BRAND.hours}
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                style={{ width: '100%' }}
              >
                <MessageCircle size={18} color="var(--gold)" /> Chat on WhatsApp
              </a>
            </div>

            <div className="luxury-card" style={{ padding: 34 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', marginBottom: 18 }}>
                Send A Message
              </h2>

              {submitted ? (
                <div style={{ padding: '20px 0' }}>
                  <CheckCircle2 size={42} color="var(--gold)" style={{ marginBottom: 12 }} />
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', marginBottom: 10 }}>
                    Demo Message Validated
                  </h3>
                  <div className="demo-notice" style={{ marginBottom: 20 }}>
                    <strong>Demo Mode Notice:</strong> Your enquiry passed client-side validation.
                    No message was transmitted to a backend server.
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-name">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className="form-control"
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-email">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      className="form-control"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-subject">
                      Subject
                    </label>
                    <select
                      id="contact-subject"
                      className="form-control"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    >
                      <option>Membership Enquiry</option>
                      <option>Personal Training</option>
                      <option>Corporate Wellness</option>
                      <option>General Question</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-message">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      className="form-control"
                      placeholder="Tell us about your fitness goals..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  <div className="demo-notice" style={{ marginBottom: 20 }}>
                    Demo Mode: Messages are validated locally and not stored or emailed.
                  </div>

                  <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
