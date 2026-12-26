import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CtaBanner({
  eyebrow = 'Begin Your Legacy',
  title = 'Ready To Step Onto The Floor?',
  subtitle = 'Experience our luxury strength arena, calibrated equipment, and elite coaching first-hand with a complimentary trial pass.',
}) {
  return (
    <section className="section" style={{ paddingTop: 56, paddingBottom: 88 }}>
      <div className="container">
        <div
          style={{
            background:
              'linear-gradient(135deg, rgba(212, 175, 55, 0.14) 0%, rgba(18, 18, 18, 0.96) 55%, rgba(8, 8, 8, 1) 100%)',
            border: '1px solid var(--gold-border-strong)',
            borderRadius: 'var(--radius-lg)',
            padding: '56px 36px',
            textAlign: 'center',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
          }}
        >
          <div className="section-eyebrow">{eyebrow}</div>
          <h2 className="section-title" style={{ marginBottom: 14 }}>
            {title}
          </h2>
          <p
            className="section-subtitle"
            style={{ maxWidth: 620, margin: '0 auto 30px' }}
          >
            {subtitle}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center' }}>
            <Link to="/free-trial" className="btn btn-gold">
              Claim Free Trial <ArrowRight size={16} />
            </Link>
            <Link to="/membership" className="btn btn-outline">
              View Memberships
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
