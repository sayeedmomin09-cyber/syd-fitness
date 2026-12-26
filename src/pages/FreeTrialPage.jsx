import { useState } from 'react';
import { CheckCircle2, Dumbbell } from 'lucide-react';
import PageHero from '../components/PageHero';
import { PROGRAMS } from '../data/gymData';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  goal: PROGRAMS[0].title,
  preferredDate: '',
  timeSlot: 'Morning (6:00 AM – 10:00 AM)',
};

export default function FreeTrialPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[+\d\s-]{8,15}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid 8–15 digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.preferredDate) {
      next.preferredDate = 'Please choose a preferred trial date.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmittedData(form);
    setForm(INITIAL_FORM);
  };

  return (
    <div>
      <PageHero
        eyebrow="Complimentary Access"
        title="Book Your"
        accent="Free Trial"
        subtitle="Experience the SYD FITNESS floor, meet a coach, and test our equipment with a 1-day VIP guest pass."
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="luxury-card" style={{ padding: 36 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--gold)', marginBottom: 14 }}>
              <Dumbbell size={20} />
              <span style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                VIP Guest Pass Request (Demo)
              </span>
            </div>

            {submittedData ? (
              <div style={{ textAlign: 'center', padding: '24px 12px' }}>
                <CheckCircle2 size={48} color="var(--gold)" style={{ margin: '0 auto 16px' }} />
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', marginBottom: 10 }}>
                  Demo Pass Preview Confirmed
                </h2>
                <p style={{ color: 'var(--text-secondary)', maxWidth: 540, margin: '0 auto 22px' }}>
                  Thank you, <strong>{submittedData.fullName}</strong>. Your trial pass for{' '}
                  <strong>{submittedData.goal}</strong> on{' '}
                  <strong>{submittedData.preferredDate}</strong> ({submittedData.timeSlot}) has been
                  validated in demo mode.
                </p>
                <div className="demo-notice" style={{ marginBottom: 24 }}>
                  <strong>Demo Mode Notice:</strong> This is a frontend portfolio demonstration.
                  No booking was sent to or stored by a live gym backend.
                </div>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setSubmittedData(null)}
                >
                  Submit Another Demo Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid-2" style={{ gap: 18 }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="trial-name">
                      Full Name
                    </label>
                    <input
                      id="trial-name"
                      type="text"
                      className="form-control"
                      placeholder="e.g. Ayaan Shaikh"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    />
                    {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="trial-phone">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="trial-phone"
                      type="tel"
                      className="form-control"
                      placeholder="e.g. +91 98765 43210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="grid-2" style={{ gap: 18 }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="trial-email">
                      Email Address
                    </label>
                    <input
                      id="trial-email"
                      type="email"
                      className="form-control"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="trial-goal">
                      Primary Training Focus
                    </label>
                    <select
                      id="trial-goal"
                      className="form-control"
                      value={form.goal}
                      onChange={(e) => setForm({ ...form, goal: e.target.value })}
                    >
                      {PROGRAMS.map((prog) => (
                        <option key={prog.id} value={prog.title}>
                          {prog.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid-2" style={{ gap: 18 }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="trial-date">
                      Preferred Date
                    </label>
                    <input
                      id="trial-date"
                      type="date"
                      className="form-control"
                      value={form.preferredDate}
                      onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                    />
                    {errors.preferredDate && (
                      <span className="form-error">{errors.preferredDate}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="trial-slot">
                      Preferred Time Slot
                    </label>
                    <select
                      id="trial-slot"
                      className="form-control"
                      value={form.timeSlot}
                      onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
                    >
                      <option>Morning (6:00 AM – 10:00 AM)</option>
                      <option>Afternoon (12:00 PM – 4:00 PM)</option>
                      <option>Evening (5:30 PM – 9:30 PM)</option>
                    </select>
                  </div>
                </div>

                <div className="demo-notice" style={{ marginBottom: 22 }}>
                  This form operates in <strong>demo mode</strong> for portfolio showcase purposes;
                  submissions are validated locally and not sent to an external server.
                </div>

                <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                  Claim Free Trial Pass
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
