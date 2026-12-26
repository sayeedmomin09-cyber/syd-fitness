import { Link } from 'react-router-dom';
import { Award, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { TRAINERS } from '../data/gymData';

export default function TrainersPage() {
  return (
    <div>
      <PageHero
        eyebrow="Coaching Team"
        title="Elite"
        accent="Trainers"
        subtitle="Work alongside certified strength, hypertrophy, conditioning, and nutrition specialists."
      />

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {TRAINERS.map((trainer) => (
              <div
                key={trainer.id}
                className="luxury-card"
                style={{ display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ height: 320, overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={trainer.image}
                    alt={trainer.name}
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
                      bottom: 16,
                      left: 20,
                      color: 'var(--gold)',
                      fontSize: '0.8rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      fontWeight: 600,
                    }}
                  >
                    {trainer.experience}
                  </span>
                </div>
                <div style={{ padding: 28, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div
                    style={{
                      color: 'var(--gold)',
                      fontSize: '0.82rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      marginBottom: 6,
                    }}
                  >
                    {trainer.role}
                  </div>
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2rem',
                      letterSpacing: '0.04em',
                      marginBottom: 10,
                    }}
                  >
                    {trainer.name}
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: 18 }}>
                    {trainer.bio}
                  </p>
                  <div style={{ marginBottom: 22, flex: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: '0.84rem',
                        color: 'var(--text-primary)',
                        marginBottom: 10,
                      }}
                    >
                      <Award size={16} color="var(--gold)" />
                      <strong>Certifications</strong>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {trainer.certifications.map((cert) => (
                        <span
                          key={cert}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6,
                            padding: '5px 12px',
                            borderRadius: 999,
                            background: 'rgba(212, 175, 55, 0.1)',
                            border: '1px solid var(--gold-border)',
                            fontSize: '0.78rem',
                            color: '#f3df9b',
                          }}
                        >
                          <CheckCircle2 size={12} color="var(--gold)" /> {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link to="/free-trial" className="btn btn-outline btn-sm" style={{ alignSelf: 'flex-start' }}>
                    Book Session With {trainer.name.split(' ')[0]}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
