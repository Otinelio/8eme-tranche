import React from 'react';
import { MessageCircle } from 'lucide-react';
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


interface FooterProps {
  restaurant: RestaurantInfo;
}

export const Footer: React.FC<FooterProps> = ({ restaurant }) => {
  return (
    <footer
      style={{
        backgroundColor: '#231A15',
        color: '#E9DCC9',
        padding: '60px 24px 100px 24px', // extra padding bottom for mobile bottom nav space
        borderTop: '1px solid rgba(194, 160, 109, 0.1)',
      }}
      className="reveal-on-scroll"
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '40px',
          textAlign: 'left',
        }}
      >
        {/* Col 1 */}
        <div>
          <h3
            style={{
              fontFamily: 'var(--font-title)',
              fontSize: '24px',
              fontWeight: 400,
              color: '#C2A06D',
              marginBottom: '16px',
              letterSpacing: '0.02em',
            }}
          >
            {restaurant.name.toUpperCase()}
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '13px',
              color: '#E9DCC9',
              opacity: 0.6,
              lineHeight: '1.6',
            }}
          >
            {restaurant.address}
          </p>
        </div>

        {/* Col 2 */}
        <div>
          <h4
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '12px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: '#C2A06D',
              marginBottom: '16px',
            }}
          >
            Horaires
          </h4>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '13px',
              color: '#E9DCC9',
              opacity: 0.8,
              whiteSpace: 'pre-line',
              lineHeight: '1.6',
            }}
          >
            {restaurant.hours}
          </p>
        </div>

        {/* Col 3 */}
        <div>
          <h4
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '12px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: '#C2A06D',
              marginBottom: '16px',
            }}
          >
            Suivez-nous
          </h4>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            {restaurant.instagram && (
              <a
                href={`https://instagram.com/${restaurant.instagram}`}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: '#E9DCC9',
                  transition: 'color 200ms ease, transform 200ms ease',
                  display: 'flex',
                  alignItems: 'center',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#C2A06D';
                  e.currentTarget.style.transform = 'scale(1.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#E9DCC9';
                  e.currentTarget.style.transform = 'scale(1.0)';
                }}
              >
                <Instagram size={18} strokeWidth={1.5} />
              </a>
            )}
            {restaurant.facebook && (
              <a
                href={restaurant.facebook.startsWith('http') ? restaurant.facebook : `https://${restaurant.facebook}`}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: '#E9DCC9',
                  transition: 'color 200ms ease, transform 200ms ease',
                  display: 'flex',
                  alignItems: 'center',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#C2A06D';
                  e.currentTarget.style.transform = 'scale(1.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#E9DCC9';
                  e.currentTarget.style.transform = 'scale(1.0)';
                }}
              >
                <Facebook size={18} strokeWidth={1.5} />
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
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1.0)';
                }}
              >
                <MessageCircle size={18} strokeWidth={1.5} />
              </a>
            )}
          </div>
        </div>
      </div>

      <div
        style={{
          borderTop: '1px solid rgba(194, 160, 109, 0.1)',
          marginTop: '40px',
          paddingTop: '20px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '11px',
            color: '#E9DCC9',
            opacity: 0.3,
          }}
        >
          &copy; 2025 {restaurant.name} &middot; Lomé, Togo. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
};
