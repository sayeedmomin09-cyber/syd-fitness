import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, User } from 'lucide-react';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { SCHEDULE_DATA } from '../data/gymData';

const DAYS = Object.keys(SCHEDULE_DATA);

export default function SchedulePage() {
  const [selectedDay, setSelectedDay] = useState(DAYS[0]);
  const classes = SCHEDULE_DATA[selectedDay] || [];

  return (
    <div>
      <PageHero
        eyebrow="Weekly Timetable"
        title="Workout"
        accent="Schedule"
        subtitle="Select a day to inspect strength blocks, HIIT sessions, and mobility clinics."
      />

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginBottom: 40 }}>
            {DAYS.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`btn btn-sm ${selectedDay === day ? 'btn-gold' : 'btn-outline'}`}
              >
                {day}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 940, margin: '0 auto' }}>
            {classes.map((session) => (
              <div
                key={`${selectedDay}-${session.time}-${session.className}`}
                className="luxury-card"
                style={{
                  padding: '24px 28px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 18,
                }}
              >
                <div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--gold)', fontSize: '0.88rem', fontWeight: 600, marginBottom: 6 }}>
                    <Clock size={15} /> {session.time}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', letterSpacing: '0.04em' }}>
                    {session.className}
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 8, color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <User size={14} color="var(--gold)" /> {session.coach}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <MapPin size={14} color="var(--gold)" /> {session.zone}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span
                    style={{
                      padding: '6px 14px',
                      borderRadius: 999,
                      border: '1px solid var(--gold-border)',
                      background: 'rgba(212, 175, 55, 0.08)',
                      color: 'var(--gold)',
                      fontSize: '0.78rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {session.intensity}
                  </span>
                  <Link to="/free-trial" className="btn btn-outline btn-sm">
                    Reserve Spot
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
