import React, { useEffect, useState } from 'react';
import { MapPin, Clock, MessageCircle } from 'lucide-react';
import type { RestaurantInfo } from '../data/mockData';

const Instagram: React.FC<{ size?: number; strokeWidth?: number }> = ({ size = 24, strokeWidth = 1.5 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Facebook: React.FC<{ size?: number; strokeWidth?: number }> = ({ size = 24, strokeWidth = 1.5 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);


interface ContactProps {
  restaurant: RestaurantInfo;
}

export const Contact: React.FC<ContactProps> = ({ restaurant }) => {
  const [isOpenNow, setIsOpenNow] = useState(false);

  useEffect(() => {
    const checkIfOpen = () => {
      // Togo timezone is GMT (UTC+0)
      const now = new Date();
      // Since workspace states show current local time in UTC: 
      // let's use the UTC day and hour to be completely precise!
      const day = now.getUTCDay(); // 0 = Sunday, 1 = Monday, 2 = Tuesday, etc.
      const hours = now.getUTCHours();
      const minutes = now.getUTCMinutes();
      const timeInDec = hours + minutes / 60;

      // Closed on Monday (day === 1)
      if (day === 1) {
        setIsOpenNow(false);
        return;
      }

      // Tuesday to Sunday: 12:00 - 15:00 and 18:00 - 23:30
      const isLunchSlot = timeInDec >= 12 && timeInDec < 15;
      const isDinnerSlot = timeInDec >= 18 && timeInDec < 23.5;

      if (isLunchSlot || isDinnerSlot) {
        setIsOpenNow(true);
      } else {
        setIsOpenNow(false);
      }
    };

    checkIfOpen();
    const interval = setInterval(checkIfOpen, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        backgroundColor: '#2E3A32',
        padding: '100px 24px 80px 24px',
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          backgroundColor: '#231A15',
          borderRadius: '12px',
          padding: '40px min(40px, 5vw)',
          maxWidth: '650px',
          width: '100%',
          border: '1px solid rgba(194, 160, 109, 0.15)',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-title)',
            fontSize: '40px',
            fontWeight: 300,
            color: '#E9DCC9',
            textAlign: 'center',
            marginBottom: '32px',
          }}
        >
          Contactez-nous
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', marginBottom: '32px' }}>
          {/* Adresse */}
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            <div style={{ color: '#C2A06D', marginTop: '4px' }}>
              <MapPin size={20} strokeWidth={1.5} />
            </div>
            <div>
              <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: '#C2A06D', marginBottom: '4px', letterSpacing: '0.08em' }}>
                Adresse
              </h4>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: '#E9DCC9', opacity: 0.85, lineHeight: 1.5 }}>
                {restaurant.address}
              </p>
            </div>
          </div>

          {/* Horaires */}
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            <div style={{ color: '#C2A06D', marginTop: '4px' }}>
              <Clock size={20} strokeWidth={1.5} />
            </div>
            <div style={{ width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: '#C2A06D', letterSpacing: '0.08em' }}>
                  Horaires
                </h4>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    backgroundColor: isOpenNow ? 'rgba(37, 211, 102, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                    padding: '2px 8px',
                    borderRadius: '20px',
                    border: isOpenNow ? '1px solid rgba(37, 211, 102, 0.3)' : '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <div
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      backgroundColor: isOpenNow ? '#25D366' : '#888',
                    }}
                  />
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '10px',
                      fontWeight: 700,
                      color: isOpenNow ? '#25D366' : '#888',
                    }}
                  >
                    {isOpenNow ? 'OUVERT' : 'FERMÉ'}
                  </span>
                </div>
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: '#E9DCC9', opacity: 0.85, lineHeight: 1.5, whiteSpace: 'pre-line' }}>
                {restaurant.hours}
              </p>
            </div>
          </div>

          {/* Facebook Link */}
          {restaurant.facebook && (
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{ color: '#C2A06D', marginTop: '4px' }}>
                <Facebook size={20} strokeWidth={1.5} />
              </div>
              <div>
                <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: '#C2A06D', marginBottom: '4px', letterSpacing: '0.08em' }}>
                  Facebook
                </h4>
                <a
                  href={restaurant.facebook.startsWith('http') ? restaurant.facebook : `https://${restaurant.facebook}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '14px',
                    color: '#C2A06D',
                    textDecoration: 'underline',
                    opacity: 0.85,
                    lineHeight: 1.5,
                  }}
                >
                  Page Facebook officielle
                </a>
              </div>
            </div>
          )}
        </div>

        {/* WhatsApp Button */}
        <button
          onClick={() => {
            const waUrl = `https://wa.me/${restaurant.whatsapp.replace('+', '')}?text=${encodeURIComponent("Bonjour La 8ème Tranche, je souhaite vous contacter.")}`;
            window.open(waUrl, '_blank');
          }}
          style={{
            width: '100%',
            height: '48px',
            backgroundColor: 'rgba(37, 211, 102, 0.12)',
            border: '1px solid #25D366',
            color: '#25D366',
            borderRadius: '8px',
            fontFamily: 'var(--font-body)',
            fontSize: '13px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            marginBottom: '32px',
            transition: 'background-color 200ms ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(37, 211, 102, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(37, 211, 102, 0.12)';
          }}
        >
          <MessageCircle size={18} />
          Écrire sur WhatsApp
        </button>

        {/* Google Maps embed iframe */}
        <div style={{ width: '100%', height: '280px', borderRadius: '12px', overflow: 'hidden', marginBottom: '24px', border: '1px solid rgba(194, 160, 109, 0.1)' }}>
          <iframe
            title="La 8ème Tranche Location"
            src="https://maps.google.com/maps?q=Lom%C3%A9%20II%20Lom%C3%A9%20Togo&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
          />
        </div>

        {/* Social Networks row */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', alignItems: 'center' }}>
          {restaurant.instagram && (
            <a
              href={`https://instagram.com/${restaurant.instagram}`}
              target="_blank"
              rel="noreferrer"
              style={{
                color: '#E9DCC9',
                opacity: 0.8,
                transition: 'color 200ms ease, transform 200ms ease',
                display: 'flex',
                alignItems: 'center',
              }}
              className="social-icon-btn"
            >
              <Instagram size={24} strokeWidth={1.5} />
            </a>
          )}
          {restaurant.facebook && (
            <a
              href={restaurant.facebook.startsWith('http') ? restaurant.facebook : `https://${restaurant.facebook}`}
              target="_blank"
              rel="noreferrer"
              style={{
                color: '#E9DCC9',
                opacity: 0.8,
                transition: 'color 200ms ease, transform 200ms ease',
                display: 'flex',
                alignItems: 'center',
              }}
              className="social-icon-btn"
            >
              <Facebook size={24} strokeWidth={1.5} />
            </a>
          )}
          {restaurant.whatsapp && (
            <a
              href={`https://wa.me/${restaurant.whatsapp.replace('+', '')}`}
              target="_blank"
              rel="noreferrer"
              style={{
                color: '#25D366',
                transition: 'color 200ms ease, transform 200ms ease',
                display: 'flex',
                alignItems: 'center',
              }}
              className="social-icon-btn"
            >
              <MessageCircle size={24} strokeWidth={1.5} />
            </a>
          )}
        </div>

        <style>{`
          .social-icon-btn:hover {
            color: #C2A06D !important;
            transform: scale(1.15);
          }
        `}</style>
      </div>
    </div>
  );
};
