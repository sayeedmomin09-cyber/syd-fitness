import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Dumbbell, Flame, Shield } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import CtaBanner from '../components/CtaBanner';
import { BRAND, IMAGES, STATS } from '../data/gymData';
import AnimatedCounter from '../components/AnimatedCounter';

const PILLARS = [
  {
    icon: Dumbbell,
    title: 'Competition-Grade Iron',
    desc: 'Calibrated plates, custom knurled Olympic bars, and precision-engineered machines maintained daily.',
  },
  {
    icon: Flame,
    title: 'Science-Backed Conditioning',
    desc: 'Structured hypertrophy, strength, and metabolic blocks designed to produce measurable progress.',
  },
  {
    icon: Shield,
    title: 'Unmatched Club Culture',
    desc: 'Focused, respectful, zero-ego atmosphere built for people who take their health and physique seriously.',
  },
  {
    icon: Award,
    title: 'Luxury Amenities',
    desc: 'Private recovery zones, immaculate locker rooms, and concierge-level member onboarding.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="Our Philosophy"
        title="About"
        accent="SYD Fitness"
        subtitle={`Built by ${BRAND.owner} as a flagship luxury fitness brand experience. ${BRAND.tagline}`}
      />

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 48 }}>
            <div>
              <div className="section-eyebrow" style={{ marginBottom: 12 }}>
                The Legacy
              </div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 18 }}>
                More Than A Gym. <span>A Performance Sanctuary.</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 18, lineHeight: 1.8 }}>
                SYD FITNESS was conceptualized to elevate what a modern strength and conditioning
                club should feel like. Instead of harsh fluorescent lighting and overcrowded floors,
                we pair moody architectural lighting with world-class equipment.
              </p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 24, lineHeight: 1.8 }}>
                Whether your goal is adding 40 kg to your deadlift, sculpting lean muscle, or
                rebuilding energy around a demanding career, our coaches and systems meet you with
                clarity and accountability.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
                {[
                  '14,000+ sq ft zoned for strength, hypertrophy, turf, and recovery',
                  'Small-group and 1-on-1 coaching tracks with structured progression',
                  'Quarterly body composition & movement screening included',
                ].map((point) => (
                  <div key={point} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle2 size={18} color="var(--gold)" />
                    <span style={{ color: 'var(--text-secondary)' }}>{point}</span>
                  </div>
                ))}
              </div>

              <Link to="/free-trial" className="btn btn-gold">
                Book A Private Tour
              </Link>
            </div>

            <div
              style={{
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                border: '1px solid var(--gold-border)',
              }}
            >
              <img
                src={IMAGES.aboutGym}
                alt="SYD FITNESS Facility"
                style={{ width: '100%', height: 460, objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeader
            eyebrow="Why SYD"
            title="Four Pillars Of"
            accent="Excellence"
            subtitle="Every touchpoint inside SYD FITNESS is intentionally designed to keep you consistent."
          />
          <div className="grid-4">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="luxury-card" style={{ padding: 28 }}>
                <pillar.icon size={28} color="var(--gold)" style={{ marginBottom: 16 }} />
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.2rem',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    marginBottom: 10,
                  }}
                >
                  {pillar.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 56, paddingBottom: 56 }}>
        <div className="container">
          <div className="grid-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="luxury-card"
                style={{ padding: 28, textAlign: 'center' }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.8rem',
                    color: 'var(--gold)',
                    lineHeight: 1,
                    marginBottom: 8,
                  }}
                >
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  {stat.label}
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
