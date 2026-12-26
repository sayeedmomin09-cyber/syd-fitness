import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, CheckCircle2, Sparkles } from 'lucide-react';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { MEMBERSHIPS } from '../data/gymData';

export default function MembershipPage() {
  const [searchParams] = useSearchParams();
  const [annualBilling, setAnnualBilling] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(MEMBERSHIPS[1].id);
  const [confirmedPlan, setConfirmedPlan] = useState(null);

  useEffect(() => {
    const paramPlan = searchParams.get('plan');
    if (paramPlan && MEMBERSHIPS.some((m) => m.id === paramPlan)) {
      setSelectedPlan(paramPlan);
    }
  }, [searchParams]);

  const activeMembership = MEMBERSHIPS.find((m) => m.id === selectedPlan) || MEMBERSHIPS[1];

  return (
    <div>
      <PageHero
        eyebrow="Club Access"
        title="Membership"
        accent="Plans"
        subtitle="Choose a tier that matches your training ambitions. Interactive demo selection with transparent pricing."
      />

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 42, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setAnnualBilling(false)}
              className={`btn btn-sm ${!annualBilling ? 'btn-gold' : 'btn-outline'}`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setAnnualBilling(true)}
              className={`btn btn-sm ${annualBilling ? 'btn-gold' : 'btn-outline'}`}
            >
              Annual Billing (Save 20%)
            </button>
          </div>

          <div className="grid-3">
            {MEMBERSHIPS.map((plan) => {
              const isSelected = selectedPlan === plan.id;
              const price = annualBilling ? plan.annualPrice : plan.monthlyPrice;
              return (
                <div
                  key={plan.id}
                  onClick={() => {
                    setSelectedPlan(plan.id);
                    setConfirmedPlan(null);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setSelectedPlan(plan.id);
                      setConfirmedPlan(null);
                    }
                  }}
                  className="luxury-card"
                  style={{
                    padding: 32,
                    cursor: 'pointer',
                    borderColor: isSelected ? 'var(--gold)' : undefined,
                    boxShadow: isSelected
                      ? '0 0 32px rgba(212, 175, 55, 0.22)'
                      : undefined,
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <span
                      style={{
                        color: 'var(--gold)',
                        fontFamily: 'var(--font-heading)',
                        fontSize: '0.82rem',
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {plan.badge}
                    </span>
                    {isSelected && <CheckCircle2 size={20} color="var(--gold)" />}
                  </div>

                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2.2rem',
                      letterSpacing: '0.05em',
                      marginBottom: 8,
                    }}
                  >
                    {plan.name}
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 20 }}>
                    {plan.description}
                  </p>

                  <div style={{ marginBottom: 24 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--gold)' }}>
                      &#8377;{price.toLocaleString()}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}> / month</span>
                  </div>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28, flex: 1 }}>
                    {plan.features.map((feat) => (
                      <li key={feat} style={{ display: 'flex', gap: 10, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        <Check size={16} color="var(--gold)" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className={`btn ${isSelected ? 'btn-gold' : 'btn-outline'}`}
                    style={{ width: '100%' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPlan(plan.id);
                      setConfirmedPlan(plan);
                    }}
                  >
                    {isSelected ? `Proceed With ${plan.name}` : `Select ${plan.name}`}
                  </button>
                </div>
              );
            })}
          </div>

          <div
            className="luxury-card"
            style={{
              marginTop: 42,
              padding: 30,
              borderColor: 'var(--gold-border)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--gold)', fontSize: '0.84rem', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 6 }}>
                  <Sparkles size={15} /> Selected Demo Tier
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem' }}>
                  {activeMembership.name} &mdash; &#8377;
                  {(annualBilling
                    ? activeMembership.annualPrice
                    : activeMembership.monthlyPrice
                  ).toLocaleString()}
                  /mo ({annualBilling ? 'Annual' : 'Monthly'} Billing)
                </h3>
              </div>
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => setConfirmedPlan(activeMembership)}
              >
                Preview Demo Enrollment
              </button>
            </div>

            {confirmedPlan && (
              <div className="demo-notice" style={{ marginTop: 20 }}>
                <strong>Demo Mode Confirmation:</strong> You selected{' '}
                <strong>{confirmedPlan.name}</strong> (
                {annualBilling ? 'Annual Billing' : 'Monthly Billing'}). In a live client
                deployment, this action connects to a payment gateway or gym CRM. No payment or
                personal data was transmitted.
              </div>
            )}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
