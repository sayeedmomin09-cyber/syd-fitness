import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { GALLERY_ITEMS } from '../data/gymData';

const CATEGORIES = ['All', ...new Set(GALLERY_ITEMS.map((item) => item.category))];

export default function GalleryPage() {
  const [category, setCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % visibleItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div>
      <PageHero
        eyebrow="Club Visuals"
        title="Facility"
        accent="Gallery"
        subtitle="Click any photograph to open the full-screen luxury lightbox preview."
      />

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginBottom: 40 }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`btn btn-sm ${category === cat ? 'btn-gold' : 'btn-outline'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="luxury-card"
                style={{
                  position: 'relative',
                  height: 290,
                  padding: 0,
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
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
                    background: 'linear-gradient(180deg, rgba(8,8,8,0.1) 30%, rgba(8,8,8,0.92) 100%)',
                    padding: 20,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <span
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        background: 'rgba(8,8,8,0.75)',
                        border: '1px solid var(--gold-border)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--gold)',
                      }}
                    >
                      <Maximize2 size={15} />
                    </span>
                  </div>
                  <div>
                    <div style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                      {item.category}
                    </div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: '#fff' }}>
                      {item.title}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            background: 'rgba(4, 4, 4, 0.94)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
          }}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            style={{
              maxWidth: 980,
              width: '100%',
              background: '#111',
              border: '1px solid var(--gold-border-strong)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setLightboxIndex(null)}
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                zIndex: 10,
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: 'rgba(8,8,8,0.85)',
                border: '1px solid var(--gold-border)',
                color: '#fff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={20} />
            </button>

            <img
              src={activePhoto.image}
              alt={activePhoto.title}
              style={{ width: '100%', maxHeight: '72vh', objectFit: 'cover' }}
            />

            <div
              style={{
                padding: '20px 26px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 16,
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ color: 'var(--gold)', fontSize: '0.78rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                  {activePhoto.category}
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem' }}>
                  {activePhoto.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {activePhoto.caption}
                </p>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length)
                  }
                >
                  <ChevronLeft size={16} /> Prev
                </button>
                <button
                  type="button"
                  className="btn btn-gold btn-sm"
                  onClick={() => setLightboxIndex((prev) => (prev + 1) % visibleItems.length)}
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <CtaBanner />
    </div>
  );
}
