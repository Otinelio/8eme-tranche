import React from 'react';
import { Home, UtensilsCrossed, Info, MapPin, Calendar, Phone, ShoppingCart } from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  whatsappNumber: string;
  cartCount: number;
  onOpenCart: () => void;
  tableNumber: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  whatsappNumber,
  cartCount,
  onOpenCart,
  tableNumber,
}) => {
  const navLinks = [
    { name: 'Accueil', path: '/', icon: Home },
    { name: 'Menu', path: '/menu', icon: UtensilsCrossed },
    { name: 'À propos', path: '/about', icon: Info },
    { name: 'Contact', path: '/contact', icon: MapPin },
  ];

  const handleReserveClick = () => {
    if (currentPath === '/') {
      const el = document.getElementById('reservation');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      onNavigate('/');
      setTimeout(() => {
        const el = document.getElementById('reservation');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    }
  };

  const isScanPage = currentPath === '/menu/scan';

  return (
    <>
      {/* Desktop Header */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '64px',
          backgroundColor: '#2E3A32',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(194, 160, 109, 0.15)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
        }}
        className="desktop-nav"
      >
        <div
          onClick={() => {
            if (!isScanPage) onNavigate('/');
          }}
          style={{
            fontFamily: 'var(--font-title)',
            fontSize: '18px',
            fontWeight: 400,
            color: '#E9DCC9',
            cursor: isScanPage ? 'default' : 'pointer',
            letterSpacing: '0.05em',
          }}
        >
          LA 8EME TRANCHE
        </div>

        {isScanPage ? (
          /* Table Scanning Header Panel */
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {tableNumber && (
              <div
                style={{
                  backgroundColor: 'rgba(194, 160, 109, 0.12)',
                  border: '1px solid rgba(194, 160, 109, 0.3)',
                  borderRadius: '4px',
                  padding: '6px 14px',
                  fontFamily: 'var(--font-title)',
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#C2A06D',
                  letterSpacing: '0.04em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span style={{ fontSize: '10px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', opacity: 0.65 }}>Table</span>
                <span>{tableNumber}</span>
              </div>
            )}

            {cartCount > 0 && (
              <button
                onClick={onOpenCart}
                style={{
                  color: '#231A15',
                  backgroundColor: '#C2A06D',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  transition: 'transform 200ms ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1.0)';
                }}
                title="Consulter le panier"
              >
                <ShoppingCart size={16} />
                <div
                  style={{
                    position: 'absolute',
                    top: '-4px',
                    right: '-4px',
                    backgroundColor: '#5E2A2A',
                    color: '#FFF',
                    fontFamily: 'var(--font-body)',
                    fontSize: '9px',
                    fontWeight: 700,
                    borderRadius: '50%',
                    minWidth: '16px',
                    height: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 3px',
                  }}
                >
                  {cartCount}
                </div>
              </button>
            )}
          </div>
        ) : (
          /* Standard Navbar Options */
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            <nav style={{ display: 'flex', gap: '24px' }}>
              {navLinks.map((link) => {
                const isActive = currentPath === link.path;
                return (
                  <button
                    key={link.path}
                    onClick={() => onNavigate(link.path)}
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '12px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#E9DCC9',
                      opacity: isActive ? 1.0 : 0.7,
                      position: 'relative',
                      transition: 'opacity 200ms ease',
                      borderBottom: isActive ? '2px solid #C2A06D' : '2px solid transparent',
                      paddingBottom: '4px',
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) e.currentTarget.style.opacity = '1.0';
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) e.currentTarget.style.opacity = '0.7';
                    }}
                  >
                    {link.name}
                  </button>
                );
              })}
            </nav>

            {/* Action Icons Panel */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {/* Call Icon */}
              <a
                href={`tel:${whatsappNumber}`}
                style={{
                  color: '#E9DCC9',
                  opacity: 0.8,
                  transition: 'color 200ms ease, transform 200ms ease',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '6px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#C2A06D';
                  e.currentTarget.style.transform = 'scale(1.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#E9DCC9';
                  e.currentTarget.style.transform = 'scale(1.0)';
                }}
                title="Nous appeler"
              >
                <Phone size={18} strokeWidth={1.5} />
              </a>

              {/* Reservation Icon */}
              <button
                onClick={handleReserveClick}
                style={{
                  color: '#E9DCC9',
                  opacity: 0.8,
                  transition: 'color 200ms ease, transform 200ms ease',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '6px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#C2A06D';
                  e.currentTarget.style.transform = 'scale(1.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#E9DCC9';
                  e.currentTarget.style.transform = 'scale(1.0)';
                }}
                title="Réserver une table"
              >
                <Calendar size={18} strokeWidth={1.5} />
              </button>

              {/* Cart Icon (Only if cart is not empty) */}
              {cartCount > 0 && (
                <button
                  onClick={onOpenCart}
                  style={{
                    color: '#231A15',
                    backgroundColor: '#C2A06D',
                    borderRadius: '50%',
                    width: '36px',
                    height: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    transition: 'transform 200ms ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1.0)';
                  }}
                  title="Consulter le panier"
                >
                  <ShoppingCart size={16} />
                  <div
                    style={{
                      position: 'absolute',
                      top: '-4px',
                      right: '-4px',
                      backgroundColor: '#5E2A2A',
                      color: '#FFF',
                      fontFamily: 'var(--font-body)',
                      fontSize: '9px',
                      fontWeight: 700,
                      borderRadius: '50%',
                      minWidth: '16px',
                      height: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0 3px',
                    }}
                  >
                    {cartCount}
                  </div>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Top Header */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '64px',
          backgroundColor: '#2E3A32',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(194, 160, 109, 0.15)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
        }}
        className="mobile-top-nav"
      >
        <div
          onClick={() => {
            if (!isScanPage) onNavigate('/');
          }}
          style={{
            fontFamily: 'var(--font-title)',
            fontSize: '16px',
            fontWeight: 400,
            color: '#E9DCC9',
            cursor: isScanPage ? 'default' : 'pointer',
            letterSpacing: '0.05em',
          }}
        >
          LA 8EME TRANCHE
        </div>

        {isScanPage ? (
          /* Table Scanning Header Panel for Mobile */
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {tableNumber && (
              <div
                style={{
                  backgroundColor: 'rgba(194, 160, 109, 0.12)',
                  border: '1px solid rgba(194, 160, 109, 0.3)',
                  borderRadius: '4px',
                  padding: '4px 10px',
                  fontFamily: 'var(--font-title)',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#C2A06D',
                  letterSpacing: '0.04em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <span style={{ fontSize: '9px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', opacity: 0.65 }}>Table</span>
                <span>{tableNumber}</span>
              </div>
            )}

            {cartCount > 0 && (
              <button
                onClick={onOpenCart}
                style={{
                  color: '#231A15',
                  backgroundColor: '#C2A06D',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  transition: 'transform 150ms ease',
                }}
              >
                <ShoppingCart size={14} />
                <div
                  style={{
                    position: 'absolute',
                    top: '-4px',
                    right: '-4px',
                    backgroundColor: '#5E2A2A',
                    color: '#FFF',
                    fontFamily: 'var(--font-body)',
                    fontSize: '9px',
                    fontWeight: 700,
                    borderRadius: '50%',
                    minWidth: '16px',
                    height: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 3px',
                  }}
                >
                  {cartCount}
                </div>
              </button>
            )}
          </div>
        ) : (
          /* Standard Navbar Options for Mobile */
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* Call Icon */}
            <a
              href={`tel:${whatsappNumber}`}
              style={{
                color: '#E9DCC9',
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Phone size={18} strokeWidth={1.5} />
            </a>

            {/* Reservation Icon */}
            <button
              onClick={handleReserveClick}
              style={{
                color: '#E9DCC9',
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Calendar size={18} strokeWidth={1.5} />
            </button>

            {/* Cart Icon (Only if cart is not empty) */}
            {cartCount > 0 && (
              <button
                onClick={onOpenCart}
                style={{
                  color: '#231A15',
                  backgroundColor: '#C2A06D',
                  borderRadius: '50%',
                  width: '34px',
                  height: '34px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  marginLeft: '4px',
                  transition: 'transform 150ms ease',
                }}
              >
                <ShoppingCart size={14} />
                <div
                  style={{
                    position: 'absolute',
                    top: '-4px',
                    right: '-4px',
                    backgroundColor: '#5E2A2A',
                    color: '#FFF',
                    fontFamily: 'var(--font-body)',
                    fontSize: '9px',
                    fontWeight: 700,
                    borderRadius: '50%',
                    minWidth: '16px',
                    height: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 3px',
                  }}
                >
                  {cartCount}
                </div>
              </button>
            )}
          </div>
        )}
      </header>

      {/* Mobile Bottom Navigation */}
      {!isScanPage && (
        <nav
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            height: 'calc(64px + env(safe-area-inset-bottom, 0px))',
            backgroundColor: '#231A15',
            borderTop: '1px solid rgba(194, 160, 109, 0.2)',
            zIndex: 100,
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            paddingBottom: 'env(safe-area-inset-bottom, 0px)',
          }}
          className="mobile-nav"
        >
          {navLinks.map((link) => {
            const isActive = currentPath === link.path;
            const Icon = link.icon;

            return (
              <button
                key={link.path}
                onClick={() => onNavigate(link.path)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  width: '25%',
                  gap: '4px',
                  color: isActive ? '#C2A06D' : '#E9DCC9',
                  opacity: isActive ? 1 : 0.45,
                  transition: 'opacity 200ms ease, color 200ms ease',
                }}
              >
                <div
                  style={{
                    transform: isActive ? 'scale(1.15)' : 'scale(1.0)',
                    transition: 'transform 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={20} strokeWidth={1.5} />
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '10px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                  }}
                >
                  {link.name}
                </span>
              </button>
            );
          })}
        </nav>
      )}

      {/* CSS overrides for desktop/mobile nav display */}
      <style>{`
        @media (min-width: 769px) {
          .mobile-nav, .mobile-top-nav {
            display: none !important;
          }
        }
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};
