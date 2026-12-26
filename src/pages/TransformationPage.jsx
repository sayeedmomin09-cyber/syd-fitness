import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Target } from 'lucide-react';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { TRANSFORMATIONS } from '../data/gymData';

export default function TransformationPage() {
  return (
    <div>
      <PageHero
        eyebrow="Portfolio Case Studies"
        title="Member"
        accent="Transformations"
        subtitle="Demo showcase profiles demonstrating how structured training blocks and nutrition accountability deliver results."
      />

      <section className="section">
        <div className="container">
          <div className="demo-notice" style={{ marginBottom: 36, textAlign: 'center' }}>
            <strong>Demo Portfolio Notice:</strong> The transformation profiles below are
            representative demo case studies created to demonstrate layout and storytelling for
            prospective gym clients.
          </div>

          <div className="grid-3">
            {TRANSFORMATIONS.map((item) => (
              <div key={item.id} className="luxury-card">
                <div style={{ height: 260, overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={item.image}
                    alt={item.client}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, transparent 40%, rgba(8,8,8,0.95) 100%)',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: 14,
                      right: 14,
                      background: 'rgba(8,8,8,0.85)',
                      border: '1px solid var(--gold-border)',
                      color: 'var(--gold)',
                      padding: '5px 12px',
                      borderRadius: 999,
                      fontSize: '0.76rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <Calendar size={13} /> {item.duration}
                  </span>
                </div>

                <div style={{ padding: 26 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--gold)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>
                    <Target size={14} /> {item.goal}
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', marginBottom: 8 }}>
                    {item.client}
                  </h2>
                  <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.94rem', marginBottom: 12 }}>
                    {item.metrics}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 16 }}>
                    {item.summary}
                  </p>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-subtle)', paddingTop: 12 }}>
                    Track: <span style={{ color: 'var(--gold)' }}>{item.program}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 44 }}>
            <Link to="/free-trial" className="btn btn-gold">
              Start Your 12-Week Blueprint <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
