import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Clock, Dumbbell } from 'lucide-react';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { PROGRAMS } from '../data/gymData';

const FILTERS = ['All', 'Intermediate – Pro', 'All Levels', 'Bespoke'];

export default function ProgramsPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredPrograms =
    activeFilter === 'All'
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.level === activeFilter);

  return (
    <div>
      <PageHero
        eyebrow="Training Systems"
        title="Signature"
        accent="Programs"
        subtitle="Filter our specialized training tracks designed for strength, hypertrophy, fat loss, and private 1-on-1 coaching."
      />

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginBottom: 44 }}>
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`btn btn-sm ${activeFilter === filter ? 'btn-gold' : 'btn-outline'}`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid-2">
            {filteredPrograms.map((program) => (
              <div key={program.id} className="luxury-card">
                <div style={{ height: 280, overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={program.image}
                    alt={program.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, transparent 40%, rgba(8,8,8,0.92) 100%)',
                    }}
                  />
                </div>
                <div style={{ padding: 30 }}>
                  <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 12, color: 'var(--gold)', fontSize: '0.84rem' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Dumbbell size={15} /> {program.level}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Clock size={15} /> {program.duration}
                    </span>
                  </div>
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2.1rem',
                      letterSpacing: '0.04em',
                      marginBottom: 12,
                    }}
                  >
                    {program.title}
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
                    {program.summary}
                  </p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 26 }}>
                    {program.highlights.map((item) => (
                      <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                        <Check size={16} color="var(--gold)" /> {item}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <Link to="/free-trial" className="btn btn-gold btn-sm">
                      Try This Program
                    </Link>
                    <Link to="/schedule" className="btn btn-outline btn-sm">
                      View Class Times
                    </Link>
                  </div>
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
