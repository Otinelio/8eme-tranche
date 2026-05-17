import React, { useState } from 'react';
import { UtensilsCrossed, GlassWater, Users, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import type { RestaurantInfo } from '../data/mockData';

interface HomeProps {
  restaurant: RestaurantInfo;
  onNavigate: (path: string) => void;
}

export const Home: React.FC<HomeProps> = ({ restaurant, onNavigate }) => {
  // Reservation Form State
  const [firstName, setFirstName] = useState('');
  const [people, setPeople] = useState('');
  const [date, setDate] = useState('');
  const [occasion, setOccasion] = useState('Dîner romantique');

  // Galerie Carousel for Mobile
  const [carouselIndex, setCarouselIndex] = useState(0);

  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      alt: 'Atmosphere interieure chaleureuse'
    },
    {
      url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
      alt: 'Partage de plats entre amis'
    },
    {
      url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
      alt: 'Selection de vins fins et toasts'
    }
  ];

  const handleSendReservation = () => {
    if (!firstName || !people || !date) {
      alert("Veuillez remplir le prénom, le nombre de personnes et la date souhaitée.");
      return;
    }
    const message = `Bonjour La 8ème Tranche, je souhaite réserver une table pour ${firstName}, ${people} personnes, le ${date}, pour un(e) ${occasion}.`;
    const waUrl = `https://wa.me/${restaurant.whatsapp.replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div>
      {/* SECTION 1 - HERO IMMERSIVE */}
      <section
        style={{
          height: '100vh',
          width: '100%',
          position: 'relative',
          backgroundImage: `url('https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1600&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* CSS Image treatment filter overlay */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(160deg, rgba(46,58,50,0.85) 0%, rgba(35,26,21,0.6) 100%)',
            backdropFilter: 'saturate(0.85) contrast(1.05)',
            WebkitBackdropFilter: 'saturate(0.85) contrast(1.05)',
            zIndex: 1,
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            textAlign: 'center',
            padding: '0 24px',
            maxWidth: '800px',
          }}
        >
          <h1
            className="reveal-on-scroll delay-100"
            style={{
              fontFamily: 'var(--font-title)',
              fontSize: 'min(72px, 12vw)',
              fontWeight: 300,
              color: '#E9DCC9',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              marginBottom: '16px',
            }}
          >
            Une table. Mille saveurs.
          </h1>
          <p
            className="reveal-on-scroll delay-200"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              fontWeight: 400,
              color: '#C2A06D',
              opacity: 0.9,
              letterSpacing: '0.05em',
              marginBottom: '32px',
              textTransform: 'uppercase',
            }}
          >
            Spécialités togolaises &middot; Cuisine ivoirienne &middot; Gastronomie française
          </p>

          <div
            className="reveal-on-scroll delay-300"
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <button
              onClick={() => onNavigate('/menu')}
              style={{
                height: '48px',
                backgroundColor: '#C2A06D',
                color: '#231A15',
                padding: '0 28px',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                borderRadius: '4px',
                transition: 'background-color 250ms ease, transform 150ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#A25B39';
                e.currentTarget.style.transform = 'scale(1.02)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#C2A06D';
                e.currentTarget.style.transform = 'scale(1.0)';
              }}
            >
              Voir le menu
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('reservation');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{
                height: '48px',
                backgroundColor: 'transparent',
                border: '1px solid rgba(194, 160, 109, 0.6)',
                color: '#E9DCC9',
                padding: '0 28px',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                borderRadius: '4px',
                transition: 'border-color 250ms ease, background-color 250ms ease, transform 150ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#C2A06D';
                e.currentTarget.style.backgroundColor = 'rgba(194, 160, 109, 0.05)';
                e.currentTarget.style.transform = 'scale(1.02)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(194, 160, 109, 0.6)';
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.transform = 'scale(1.0)';
              }}
            >
              Réserver
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          className="pulse-down-anim"
          style={{
            position: 'absolute',
            bottom: '32px',
            width: '2px',
            height: '32px',
            backgroundColor: '#C2A06D',
            opacity: 0.5,
            zIndex: 2,
          }}
        />
      </section>

      {/* SECTION 2 - NOTRE UNIVERS */}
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
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px',
          }}
        >
          <div
            className="reveal-on-scroll"
            style={{ textAlign: 'center', padding: '0 16px' }}
          >
            <div style={{ display: 'inline-flex', marginBottom: '16px', color: '#A25B39' }}>
              <UtensilsCrossed size={24} strokeWidth={1.5} />
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-title)',
                fontSize: '22px',
                fontWeight: 400,
                marginBottom: '12px',
                color: '#2E3A32',
              }}
            >
              Trois cuisines, une table
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '14px',
                color: '#2E3A32',
                opacity: 0.8,
                lineHeight: 1.6,
              }}
            >
              Togolaise, ivoirienne, française. Chaque repas est un voyage gourmand sans quitter Lomé.
            </p>
          </div>

          <div
            className="reveal-on-scroll"
            style={{ textAlign: 'center', padding: '0 16px', animationDelay: '150ms' }}
          >
            <div style={{ display: 'inline-flex', marginBottom: '16px', color: '#A25B39' }}>
              <GlassWater size={24} strokeWidth={1.5} />
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-title)',
                fontSize: '22px',
                fontWeight: 400,
                marginBottom: '12px',
                color: '#2E3A32',
              }}
            >
              La cave et les cocktails
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '14px',
                color: '#2E3A32',
                opacity: 0.8,
                lineHeight: 1.6,
              }}
            >
              Une sélection fine de crus français, de cocktails parfumés maison et de boissons rafraîchissantes.
            </p>
          </div>

          <div
            className="reveal-on-scroll"
            style={{ textAlign: 'center', padding: '0 16px', animationDelay: '300ms' }}
          >
            <div style={{ display: 'inline-flex', marginBottom: '16px', color: '#A25B39' }}>
              <Users size={24} strokeWidth={1.5} />
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-title)',
                fontSize: '22px',
                fontWeight: 400,
                marginBottom: '12px',
                color: '#2E3A32',
              }}
            >
              L'art de recevoir
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '14px',
                color: '#2E3A32',
                opacity: 0.8,
                lineHeight: 1.6,
              }}
            >
              Dîner romantique, anniversaire, repas d'affaires ou retrouvailles en famille — chaque table a son histoire.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3 - SELECTION SIGNATURE */}
      <section
        style={{
          backgroundColor: '#2E3A32',
          padding: '80px 24px',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2
            style={{
              fontFamily: 'var(--font-title)',
              fontSize: '48px',
              fontWeight: 400,
              textAlign: 'center',
              color: '#E9DCC9',
              marginBottom: '48px',
              letterSpacing: '-0.01em',
            }}
          >
            Les incontournables
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {/* Featured Item 1 */}
            <div
              onClick={() => onNavigate('/menu')}
              style={{
                backgroundColor: '#231A15',
                borderRadius: '8px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 300ms ease',
              }}
              className="featured-card"
            >
              <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                <img
                  src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
                  alt="Attiéké poisson braisé"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  className="premium-image featured-img"
                />
              </div>
              <div style={{ padding: '20px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#C2A06D',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                  }}
                >
                  Cuisine ivoirienne
                </span>
                <h4
                  style={{
                    fontFamily: 'var(--font-title)',
                    fontSize: '20px',
                    fontWeight: 600,
                    color: '#E9DCC9',
                    margin: '8px 0 16px 0',
                  }}
                >
                  Attiéké poisson braisé
                </h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '18px', fontWeight: 700, color: '#C2A06D' }}>
                    3 000 FCFA
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '11px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      color: '#E9DCC9',
                      borderBottom: '1px solid #C2A06D',
                      paddingBottom: '2px',
                    }}
                  >
                    Commander
                  </span>
                </div>
              </div>
            </div>

            {/* Featured Item 2 */}
            <div
              onClick={() => onNavigate('/menu')}
              style={{
                backgroundColor: '#231A15',
                borderRadius: '8px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 300ms ease',
              }}
              className="featured-card"
            >
              <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                <img
                  src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80"
                  alt="Filet de capitaine grillé"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  className="premium-image featured-img"
                />
              </div>
              <div style={{ padding: '20px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#C2A06D',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                  }}
                >
                  Grillades
                </span>
                <h4
                  style={{
                    fontFamily: 'var(--font-title)',
                    fontSize: '20px',
                    fontWeight: 600,
                    color: '#E9DCC9',
                    margin: '8px 0 16px 0',
                  }}
                >
                  Filet de capitaine grillé
                </h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '18px', fontWeight: 700, color: '#C2A06D' }}>
                    5 500 FCFA
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '11px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      color: '#E9DCC9',
                      borderBottom: '1px solid #C2A06D',
                      paddingBottom: '2px',
                    }}
                  >
                    Commander
                  </span>
                </div>
              </div>
            </div>

            {/* Featured Item 3 */}
            <div
              onClick={() => onNavigate('/menu')}
              style={{
                backgroundColor: '#231A15',
                borderRadius: '8px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 300ms ease',
              }}
              className="featured-card"
            >
              <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                <img
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
                  alt="Plancha mixte"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  className="premium-image featured-img"
                />
              </div>
              <div style={{ padding: '20px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#C2A06D',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                  }}
                >
                  Grillades
                </span>
                <h4
                  style={{
                    fontFamily: 'var(--font-title)',
                    fontSize: '20px',
                    fontWeight: 600,
                    color: '#E9DCC9',
                    margin: '8px 0 16px 0',
                  }}
                >
                  Plancha mixte
                </h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '18px', fontWeight: 700, color: '#C2A06D' }}>
                    8 000 FCFA
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '11px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      color: '#E9DCC9',
                      borderBottom: '1px solid #C2A06D',
                      paddingBottom: '2px',
                    }}
                  >
                    Commander
                  </span>
                </div>
              </div>
            </div>

            {/* Featured Item 4 */}
            <div
              onClick={() => onNavigate('/menu')}
              style={{
                backgroundColor: '#231A15',
                borderRadius: '8px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 300ms ease',
              }}
              className="featured-card"
            >
              <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                <img
                  src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80"
                  alt="Cocktail maison signature"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  className="premium-image featured-img"
                />
              </div>
              <div style={{ padding: '20px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#C2A06D',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                  }}
                >
                  Cocktails
                </span>
                <h4
                  style={{
                    fontFamily: 'var(--font-title)',
                    fontSize: '20px',
                    fontWeight: 600,
                    color: '#E9DCC9',
                    margin: '8px 0 16px 0',
                  }}
                >
                  Cocktail maison signature
                </h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '18px', fontWeight: 700, color: '#C2A06D' }}>
                    4 000 FCFA
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '11px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      color: '#E9DCC9',
                      borderBottom: '1px solid #C2A06D',
                      paddingBottom: '2px',
                    }}
                  >
                    Commander
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          .featured-card:hover {
            transform: scale(1.02);
          }
          .featured-card:hover .featured-img {
            transform: scale(1.05);
          }
        `}</style>
      </section>

      {/* SECTION 4 - AMBIANCE GALERIE */}
      <section
        style={{
          backgroundColor: '#231A15',
          padding: '80px 24px',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2
            style={{
              fontFamily: 'var(--font-title)',
              fontStyle: 'italic',
              fontSize: '36px',
              fontWeight: 400,
              textAlign: 'center',
              color: '#C2A06D',
              marginBottom: '48px',
            }}
          >
            "Là où les saveurs se rencontrent."
          </h2>

          {/* Desktop Grid Layout */}
          <div className="gallery-grid" style={{ display: 'flex', gap: '24px' }}>
            <div style={{ flex: '6', height: '450px', borderRadius: '8px', overflow: 'hidden' }}>
              <img
                src={galleryImages[0].url}
                alt={galleryImages[0].alt}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                className="premium-image"
              />
            </div>
            <div style={{ flex: '4', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ height: '213px', borderRadius: '8px', overflow: 'hidden' }}>
                <img
                  src={galleryImages[1].url}
                  alt={galleryImages[1].alt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  className="premium-image"
                />
              </div>
              <div style={{ height: '213px', borderRadius: '8px', overflow: 'hidden' }}>
                <img
                  src={galleryImages[2].url}
                  alt={galleryImages[2].alt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  className="premium-image"
                />
              </div>
            </div>
          </div>

          {/* Mobile Carousel Layout */}
          <div className="gallery-carousel" style={{ position: 'relative', overflow: 'hidden', borderRadius: '8px' }}>
            <div style={{ height: '280px', width: '100%', position: 'relative' }}>
              <img
                src={galleryImages[carouselIndex].url}
                alt={galleryImages[carouselIndex].alt}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                className="premium-image"
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                  padding: '12px',
                  textAlign: 'center',
                  fontFamily: 'var(--font-body)',
                  fontSize: '12px',
                  color: '#E9DCC9',
                }}
              >
                {galleryImages[carouselIndex].alt}
              </div>
            </div>
            <button
              onClick={() => setCarouselIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1))}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(35, 26, 21, 0.7)',
                color: '#C2A06D',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => setCarouselIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1))}
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(35, 26, 21, 0.7)',
                color: '#C2A06D',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .gallery-grid {
              display: none !important;
            }
            .gallery-carousel {
              display: block !important;
            }
          }
          @media (min-width: 769px) {
            .gallery-carousel {
              display: none !important;
            }
          }
        `}</style>
      </section>

      {/* SECTION 5 - RESERVATION RAPIDE */}
      <section
        id="reservation"
        style={{
          backgroundColor: '#E9DCC9',
          color: '#2E3A32',
          padding: '80px 24px',
        }}
      >
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <h2
            style={{
              fontFamily: 'var(--font-title)',
              fontSize: '40px',
              fontWeight: 400,
              color: '#2E3A32',
              marginBottom: '8px',
            }}
          >
            Réservez votre table
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              color: '#2E3A32',
              opacity: 0.8,
              marginBottom: '40px',
            }}
          >
            Pour un anniversaire, un dîner romantique ou un repas d'affaires — nous préparons votre moment.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', textAlign: 'left' }}>
            <div>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Votre prénom"
                style={{
                  width: '100%',
                  height: '44px',
                  border: 'none',
                  borderBottom: '1px solid #A25B39',
                  backgroundColor: 'transparent',
                  fontFamily: 'var(--font-body)',
                  fontSize: '14px',
                  color: '#2E3A32',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <input
                type="number"
                value={people}
                onChange={(e) => setPeople(e.target.value)}
                placeholder="Nombre de personnes"
                style={{
                  width: '100%',
                  height: '44px',
                  border: 'none',
                  borderBottom: '1px solid #A25B39',
                  backgroundColor: 'transparent',
                  fontFamily: 'var(--font-body)',
                  fontSize: '14px',
                  color: '#2E3A32',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="Date souhaitée (ex : Ce soir à 20h, ou 25 Mai)"
                style={{
                  width: '100%',
                  height: '44px',
                  border: 'none',
                  borderBottom: '1px solid #A25B39',
                  backgroundColor: 'transparent',
                  fontFamily: 'var(--font-body)',
                  fontSize: '14px',
                  color: '#2E3A32',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: '#A25B39',
                  display: 'block',
                  marginBottom: '6px',
                }}
              >
                Occasion
              </label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                style={{
                  width: '100%',
                  height: '44px',
                  border: 'none',
                  borderBottom: '1px solid #A25B39',
                  backgroundColor: 'transparent',
                  fontFamily: 'var(--font-body)',
                  fontSize: '14px',
                  color: '#2E3A32',
                  outline: 'none',
                }}
              >
                <option value="Dîner romantique">Dîner romantique</option>
                <option value="Anniversaire">Anniversaire</option>
                <option value="Business meeting">Business meeting</option>
                <option value="En famille">En famille</option>
                <option value="Entre amis">Entre amis</option>
              </select>
            </div>

            <button
              onClick={handleSendReservation}
              style={{
                marginTop: '16px',
                height: '52px',
                backgroundColor: '#25D366',
                color: '#FFF',
                borderRadius: '4px',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'background-color 200ms ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1ebe57')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#25D366')}
            >
              <MessageCircle size={18} />
              Réserver via WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 6 - TEMOIGNAGES */}
      <section
        style={{
          backgroundColor: '#2E3A32',
          padding: '80px 24px',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2
            style={{
              fontFamily: 'var(--font-title)',
              fontSize: '40px',
              fontWeight: 400,
              color: '#E9DCC9',
              textAlign: 'center',
              marginBottom: '48px',
            }}
          >
            Ce qu'ils en disent
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {/* Testimonial 1 */}
            <div
              style={{
                backgroundColor: 'rgba(35, 26, 21, 0.4)',
                borderRadius: '8px',
                padding: '32px 24px',
                border: '1px solid rgba(194, 160, 109, 0.1)',
                textAlign: 'center',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-title)',
                  fontStyle: 'italic',
                  fontSize: '18px',
                  color: '#E9DCC9',
                  lineHeight: '1.6',
                  marginBottom: '24px',
                }}
              >
                "Une cuisine qui mélange les cultures avec une finesse rare. On revient à chaque occasion."
              </p>
              <div style={{ width: '40px', height: '1px', backgroundColor: 'rgba(162, 91, 57, 0.3)', margin: '0 auto 16px auto' }} />
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#C2A06D',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                }}
              >
                Adjoa K., Lomé
              </span>
            </div>

            {/* Testimonial 2 */}
            <div
              style={{
                backgroundColor: 'rgba(35, 26, 21, 0.4)',
                borderRadius: '8px',
                padding: '32px 24px',
                border: '1px solid rgba(194, 160, 109, 0.1)',
                textAlign: 'center',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-title)',
                  fontStyle: 'italic',
                  fontSize: '18px',
                  color: '#E9DCC9',
                  lineHeight: '1.6',
                  marginBottom: '24px',
                }}
              >
                "Meilleur attiéké de Lomé dans un cadre élégant. La cave est une vraie surprise."
              </p>
              <div style={{ width: '40px', height: '1px', backgroundColor: 'rgba(162, 91, 57, 0.3)', margin: '0 auto 16px auto' }} />
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#C2A06D',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                }}
              >
                Marc D., Voyageur d'affaires
              </span>
            </div>

            {/* Testimonial 3 */}
            <div
              style={{
                backgroundColor: 'rgba(35, 26, 21, 0.4)',
                borderRadius: '8px',
                padding: '32px 24px',
                border: '1px solid rgba(194, 160, 109, 0.1)',
                textAlign: 'center',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-title)',
                  fontStyle: 'italic',
                  fontSize: '18px',
                  color: '#E9DCC9',
                  lineHeight: '1.6',
                  marginBottom: '24px',
                }}
              >
                "L'anniversaire de ma fille était parfait. Accueil chaleureux, plats magnifiques."
              </p>
              <div style={{ width: '40px', height: '1px', backgroundColor: 'rgba(162, 91, 57, 0.3)', margin: '0 auto 16px auto' }} />
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#C2A06D',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                }}
              >
                Afi S., Lomé
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
