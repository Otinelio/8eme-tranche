import React, { useEffect, useState } from 'react';
import type { RestaurantInfo } from '../data/mockData';

interface AboutProps {
  restaurant: RestaurantInfo;
}

export const About: React.FC<AboutProps> = ({ restaurant }) => {
  const [lineWidth, setLineWidth] = useState(0);

  useEffect(() => {
    // Animate signature timeline line
    const timer = setTimeout(() => {
      setLineWidth(100);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      {/* Hero demi-écran (50vh) */}
      <section
        style={{
          height: '50vh',
          width: '100%',
          position: 'relative',
          backgroundImage: `url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(46, 58, 50, 0.7)',
            backdropFilter: 'saturate(0.85) contrast(1.05)',
            WebkitBackdropFilter: 'saturate(0.85) contrast(1.05)',
            zIndex: 1,
          }}
        />
        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 24px' }}>
          <h1
            style={{
              fontFamily: 'var(--font-title)',
              fontSize: '56px',
              fontWeight: 300,
              color: '#E9DCC9',
              letterSpacing: '-0.02em',
            }}
          >
            L'Art de Recevoir
          </h1>
        </div>
      </section>

      {/* Section philosophie */}
      <section
        style={{
          backgroundColor: '#E9DCC9',
          color: '#2E3A32',
          padding: '80px 24px',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Text */}
          <div style={{ flex: '1 1 500px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-title)',
                fontSize: '36px',
                fontWeight: 400,
                color: '#2E3A32',
                marginBottom: '24px',
                lineHeight: '1.2',
              }}
            >
              Une rencontre de saveurs & d'héritages
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '15px',
                lineHeight: '1.8',
                color: '#2E3A32',
                opacity: 0.9,
                marginBottom: '16px',
              }}
            >
              {restaurant.name} est née d'une conviction simple : que la meilleure table est celle où l'on revient.
              Nichée au cœur de Lomé II, notre cuisine rassemble trois héritages — le fouet
              des épices togolaises, la générosité de la table ivoirienne, et la précision de la gastronomie française.
            </p>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '15px',
                lineHeight: '1.8',
                color: '#2E3A32',
                opacity: 0.9,
              }}
            >
              Chaque plat que nous créons raconte une histoire d'exploration et de respect du produit frais, pour
              créer une expérience culinaire et humaine qui ne ressemble à aucune autre dans la ville de Lomé.
            </p>
          </div>

          {/* Right Column: Portrait Image */}
          <div style={{ flex: '1 1 400px', height: '500px', borderRadius: '12px', overflow: 'hidden' }}>
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80"
              alt="Chef en cuisine"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              className="premium-image"
            />
          </div>
        </div>
      </section>

      {/* Section ambiance */}
      <section
        style={{
          backgroundColor: '#2E3A32',
          padding: '80px 24px',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '24px',
              alignItems: 'center',
            }}
          >
            {/* Grid Image 1 */}
            <div style={{ height: '300px', borderRadius: '8px', overflow: 'hidden' }}>
              <img
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=80"
                alt="Dressage de plat"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                className="premium-image"
              />
            </div>

            {/* Citation central block */}
            <div
              style={{
                height: '300px',
                borderRadius: '8px',
                border: '1px dashed rgba(194, 160, 109, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px',
                textAlign: 'center',
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-title)',
                  fontStyle: 'italic',
                  fontSize: '32px',
                  fontWeight: 400,
                  color: '#C2A06D',
                }}
              >
                "Le goût du partage."
              </h3>
            </div>

            {/* Grid Image 2 */}
            <div style={{ height: '300px', borderRadius: '8px', overflow: 'hidden' }}>
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
                alt="Viande grillee premium"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                className="premium-image"
              />
            </div>

            {/* Grid Image 3 */}
            <div style={{ height: '300px', borderRadius: '8px', overflow: 'hidden' }}>
              <img
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80"
                alt="Preparation de cocktails"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                className="premium-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Signature page timeline */}
      <section
        style={{
          backgroundColor: '#231A15',
          padding: '100px 24px',
          textAlign: 'center',
          overflow: 'hidden',
        }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px',
              position: 'relative',
              zIndex: 2,
            }}
          >
            <div>
              <h4
                style={{
                  fontFamily: 'var(--font-title)',
                  fontSize: '24px',
                  fontWeight: 400,
                  color: '#E9DCC9',
                }}
              >
                L'accueil
              </h4>
            </div>
            <div>
              <h4
                style={{
                  fontFamily: 'var(--font-title)',
                  fontSize: '24px',
                  fontWeight: 400,
                  color: '#E9DCC9',
                }}
              >
                Les saveurs
              </h4>
            </div>
            <div>
              <h4
                style={{
                  fontFamily: 'var(--font-title)',
                  fontSize: '24px',
                  fontWeight: 400,
                  color: '#E9DCC9',
                }}
              >
                Le moment
              </h4>
            </div>
          </div>

          {/* Animating Line */}
          <div
            style={{
              height: '1px',
              width: '100%',
              backgroundColor: 'rgba(194, 160, 109, 0.2)',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                height: '100%',
                backgroundColor: '#C2A06D',
                width: `${lineWidth}%`,
                transition: 'width 1200ms ease-out',
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
