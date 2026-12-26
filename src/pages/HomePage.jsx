import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Dumbbell, ShieldCheck, Star, Trophy } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import SectionHeader from '../components/SectionHeader';
import CtaBanner from '../components/CtaBanner';
import {
  BRAND,
  DEMO_TESTIMONIALS,
  GALLERY_ITEMS,
  IMAGES,
  MEMBERSHIPS,
  PROGRAMS,
  STATS,
  TRAINERS,
  TRANSFORMATIONS,
} from '../data/gymData';

export default function HomePage() {
  const [annualBilling, setAnnualBilling] = useState(true);

  return (
    <div>
      {/* 1. Cinematic Hero Section */}
      <section
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '120px 24px 84px',
          overflow: 'hidden',
        }}
      >
        <img
          src={IMAGES.heroGym}
          alt="SYD FITNESS Luxury Gym Floor"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.45) contrast(1.08)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(8,8,8,0.82) 0%, rgba(8,8,8,0.45) 48%, rgba(8,8,8,0.96) 100%)',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            style={{ maxWidth: 920, margin: '0 auto' }}
          >
            <div className="section-eyebrow" style={{ marginBottom: 18 }}>
              <Dumbbell size={14} /> {BRAND.tagline}
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3.2rem, 7.6vw, 6.4rem)',
                lineHeight: 0.92,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                marginBottom: 22,
              }}
            >
              <span style={{ color: 'var(--gold)', display: 'block' }}>
                TRANSFORM YOUR BODY.
              </span>
              <span style={{ color: '#ffffff', display: 'block' }}>
                UNLEASH YOUR POTENTIAL.
              </span>
            </h1>

            <p
              style={{
                maxWidth: 640,
                margin: '0 auto 34px',
                color: '#d4d4d4',
                fontSize: 'clamp(1rem, 1.8vw, 1.18rem)',
                lineHeight: 1.7,
              }}
            >
              Your journey to a stronger, healthier and more confident you starts here.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center' }}>
              <Link to="/membership" className="btn btn-gold">
                JOIN NOW <ArrowRight size={16} />
              </Link>
              <Link to="/programs" className="btn btn-outline">
                EXPLORE PROGRAMS
              </Link>
            </div>

            <div
              style={{
                marginTop: 38,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 20px',
                borderRadius: 999,
                background: 'rgba(14, 14, 14, 0.72)',
                border: '1px solid var(--gold-border)',
                fontSize: '0.88rem',
                color: 'var(--text-secondary)',
              }}
            >
              <strong style={{ color: 'var(--gold)', fontSize: '1rem' }}>4.9</strong>
              <span style={{ display: 'inline-flex', gap: 3 }}>
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={14} fill="#D4AF37" color="#D4AF37" />
                ))}
              </span>
              <span>Luxury Strength &amp; Conditioning Club &bull; Demo Showcase</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Gym Statistics with Animated Counters */}
      <section
        style={{
          borderTop: '1px solid var(--gold-border)',
          borderBottom: '1px solid var(--gold-border)',
          background: '#0c0c0c',
          padding: '44px 0',
        }}
      >
        <div className="container">
          <div className="grid-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                style={{
                  textAlign: 'center',
                  padding: '16px 12px',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2.4rem, 4vw, 3.3rem)',
                    color: 'var(--gold)',
                    lineHeight: 1,
                    marginBottom: 6,
                  }}
                >
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div
                  style={{
                    fontSize: '0.85rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About SYD Fitness Introduction */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 48 }}>
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              style={{
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                border: '1px solid var(--gold-border)',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.7)',
              }}
            >
              <img
                src={IMAGES.aboutGym}
                alt="SYD FITNESS Training Floor"
                style={{ width: '100%', height: 420, objectFit: 'cover' }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
            >
              <div className="section-eyebrow" style={{ marginBottom: 12 }}>
                About SYD Fitness
              </div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 18 }}>
                Engineered For <span>Peak Performance</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 18, lineHeight: 1.8 }}>
                Founded with an uncompromising vision by {BRAND.owner}, SYD FITNESS blends
                architectural dark-luxury aesthetics with competition-grade strength equipment and
                evidence-based coaching.
              </p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 28, lineHeight: 1.8 }}>
                Every square foot is designed to eliminate distractions—giving beginners, athletes,
                and executives an environment where discipline turns into lasting legacy.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 28 }}>
                {[
                  { icon: ShieldCheck, text: 'Calibrated Olympic Plates' },
                  { icon: Trophy, text: 'Result-Driven Coaching' },
                ].map((item) => (
                  <div
                    key={item.text}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '12px 14px',
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.9rem',
                    }}
                  >
                    <item.icon size={18} color="var(--gold)" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>

              <Link to="/about" className="btn btn-outline">
                Discover Our Story <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Fitness Programs */}
      <section className="section section-dark">
        <div className="container">
          <SectionHeader
            eyebrow="Training Disciplines"
            title="Signature"
            accent="Programs"
            subtitle="Structured training tracks crafted for raw strength, sculpted hypertrophy, metabolic conditioning, and bespoke 1-on-1 coaching."
          />

          <div className="grid-2">
            {PROGRAMS.map((program) => (
              <div key={program.id} className="luxury-card">
                <div style={{ position: 'relative', height: 250, overflow: 'hidden' }}>
                  <img
                    src={program.image}
                    alt={program.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, transparent 35%, rgba(8,8,8,0.92) 100%)',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: 16,
                      left: 16,
                      background: 'rgba(8, 8, 8, 0.82)',
                      border: '1px solid var(--gold-border)',
                      color: 'var(--gold)',
                      padding: '5px 12px',
                      borderRadius: 999,
                      fontSize: '0.75rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {program.level}
                  </span>
                </div>
                <div style={{ padding: 26 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 10,
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.4rem',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {program.title}
                    </h3>
                    <span style={{ color: 'var(--gold)', fontSize: '0.84rem' }}>
                      {program.duration}
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: 18 }}>
                    {program.summary}
                  </p>
                  <Link
                    to="/programs"
                    style={{
                      color: 'var(--gold)',
                      fontFamily: 'var(--font-heading)',
                      letterSpacing: '0.1em',
                      fontSize: '0.88rem',
                      textTransform: 'uppercase',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    Program Details <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Professional Trainers */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Coaching Roster"
            title="Meet Our"
            accent="Elite Trainers"
            subtitle="Certified strength, conditioning, and nutrition specialists dedicated to guiding every rep and milestone."
          />

          <div className="grid-3">
            {TRAINERS.slice(0, 3).map((trainer) => (
              <div key={trainer.id} className="luxury-card">
                <div style={{ height: 300, overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, transparent 45%, rgba(8,8,8,0.95) 100%)',
                    }}
                  />
                </div>
                <div style={{ padding: 24 }}>
                  <div
                    style={{
                      fontSize: '0.76rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--gold)',
                      marginBottom: 6,
                    }}
                  >
                    {trainer.role}
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.35rem',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      marginBottom: 8,
                    }}
                  >
                    {trainer.name}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 14 }}>
                    {trainer.specialty}
                  </p>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {trainer.experience}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/trainers" className="btn btn-outline">
              View All Coaches <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Membership Pricing Cards */}
      <section className="section section-dark">
        <div className="container">
          <SectionHeader
            eyebrow="Club Tiers"
            title="Luxury"
            accent="Membership"
            subtitle="Transparent demo membership tiers with flexible billing. Select a tier to preview enrollment."
          />

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 12,
              marginBottom: 40,
            }}
          >
            <button
              type="button"
              className={`btn btn-sm ${!annualBilling ? 'btn-gold' : 'btn-outline'}`}
              onClick={() => setAnnualBilling(false)}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              className={`btn btn-sm ${annualBilling ? 'btn-gold' : 'btn-outline'}`}
              onClick={() => setAnnualBilling(true)}
            >
              Annual Billing (Save 20%)
            </button>
          </div>

          <div className="grid-3">
            {MEMBERSHIPS.map((plan) => {
              const price = annualBilling ? plan.annualPrice : plan.monthlyPrice;
              return (
                <div
                  key={plan.id}
                  className="luxury-card"
                  style={{
                    padding: 32,
                    borderColor: plan.featured ? 'var(--gold-border-strong)' : undefined,
                    background: plan.featured
                      ? 'linear-gradient(180deg, rgba(212,175,55,0.1) 0%, #141414 45%)'
                      : undefined,
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 14,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-heading)',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'var(--gold)',
                        fontSize: '0.82rem',
                      }}
                    >
                      {plan.badge}
                    </span>
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2.1rem',
                      letterSpacing: '0.05em',
                      marginBottom: 8,
                    }}
                  >
                    {plan.name}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 22 }}>
                    {plan.description}
                  </p>

                  <div style={{ marginBottom: 24 }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '2.9rem',
                        color: 'var(--gold)',
                      }}
                    >
                      &#8377;{price.toLocaleString()}
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}> / month</span>
                  </div>

                  <ul
                    style={{
                      listStyle: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                      marginBottom: 28,
                      flex: 1,
                    }}
                  >
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 10,
                          color: 'var(--text-secondary)',
                          fontSize: '0.9rem',
                        }}
                      >
                        <Check size={16} color="var(--gold)" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/membership?plan=${plan.id}`}
                    className={`btn ${plan.featured ? 'btn-gold' : 'btn-outline'}`}
                    style={{ width: '100%' }}
                  >
                    Select {plan.name}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Transformation Showcase */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Results Showcase"
            title="Real Discipline."
            accent="Transformations"
            subtitle="Representative portfolio case studies illustrating structured 12-to-20 week coaching milestones."
          />

          <div className="grid-3">
            {TRANSFORMATIONS.map((item) => (
              <div key={item.id} className="luxury-card">
                <div style={{ height: 220, overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={item.image}
                    alt={item.client}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 12,
                      left: 12,
                      background: 'rgba(8,8,8,0.85)',
                      border: '1px solid var(--gold-border)',
                      color: 'var(--gold)',
                      padding: '4px 10px',
                      borderRadius: 4,
                      fontSize: '0.75rem',
                    }}
                  >
                    {item.duration}
                  </span>
                </div>
                <div style={{ padding: 24 }}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.15rem',
                      marginBottom: 8,
                    }}
                  >
                    {item.client}
                  </h3>
                  <div
                    style={{
                      color: 'var(--gold)',
                      fontWeight: 600,
                      fontSize: '0.88rem',
                      marginBottom: 10,
                    }}
                  >
                    {item.metrics}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 38 }}>
            <Link to="/transformation" className="btn btn-outline">
              Explore Transformations <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Gym Photo Gallery Preview */}
      <section className="section section-dark">
        <div className="container">
          <SectionHeader
            eyebrow="Inside The Club"
            title="Facility"
            accent="Gallery"
            subtitle="Step inside our dark-luxury training zones, competition platforms, and private coaching bays."
          />

          <div className="grid-4">
            {GALLERY_ITEMS.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="luxury-card"
                style={{ position: 'relative', height: 250 }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 40%, rgba(8,8,8,0.92) 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: 18,
                  }}
                >
                  <span style={{ color: 'var(--gold)', fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                    {item.category}
                  </span>
                  <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', letterSpacing: '0.05em' }}>
                    {item.title}
                  </strong>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Demo Customer Testimonials */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Member Feedback (Demo)"
            title="Club"
            accent="Testimonials"
            subtitle="Sample portfolio testimonials demonstrating how member reviews are presented for prospective gym owners."
          />

          <div className="grid-3">
            {DEMO_TESTIMONIALS.map((review) => (
              <div key={review.id} className="luxury-card" style={{ padding: 28 }}>
                <div style={{ display: 'flex', gap: 4, marginBottom: 14 }}>
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={15} fill="#D4AF37" color="#D4AF37" />
                  ))}
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: 20, lineHeight: 1.7 }}>
                  &ldquo;{review.quote}&rdquo;
                </p>
                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 14 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{review.name}</div>
                  <div style={{ color: 'var(--gold)', fontSize: '0.76rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    {review.tag}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CTA Banner */}
      <CtaBanner />
    </div>
  );
}
