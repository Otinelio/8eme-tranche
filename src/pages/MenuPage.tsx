import React, { useState, useEffect } from 'react';
import {
  Hash,
  Plus,
  Minus,
  Clock,
  Flame,
  BellRing,
  CheckCircle
} from 'lucide-react';
import {
  type MenuItem,
  getRestaurantData,
  getOrders
} from '../data/mockData';
import type { CartItem } from '../App';

interface MenuPageProps {
  scanMode: boolean;
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onDecreaseQty: (itemId: string) => void;
  setTableNumber: (num: string) => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({
  scanMode,
  cart,
  onAddToCart,
  onDecreaseQty,
  setTableNumber,
}) => {
  const [data, setData] = useState(() => getRestaurantData());
  const [activeCategory, setActiveCategory] = useState<string>('');
  
  // Scanned mode table modal state
  const [showTableModal, setShowTableModal] = useState(false);
  const [tableNumberInput, setTableNumberInput] = useState('');

  // Follow order status state
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);
  const [orderStatus, setOrderStatus] = useState<"pending" | "preparing" | "ready" | "served" | null>(null);

  // Load restaurant data and handle scanMode requirements
  useEffect(() => {
    const rData = getRestaurantData();
    setData(rData);
    if (rData.categories.length > 0) {
      setActiveCategory(rData.categories[0].id);
    }

    if (scanMode) {
      const storedTable = localStorage.getItem('tableNumber');
      if (!storedTable) {
        setShowTableModal(true);
      } else {
        setTableNumber(storedTable);
      }

      // Check last order
      const storedLastOrderId = localStorage.getItem('legrm_last_order_id');
      if (storedLastOrderId) {
        setLastOrderId(storedLastOrderId);
      }
    }
  }, [scanMode, setTableNumber]);

  // Order status polling and storage listener
  useEffect(() => {
    if (!scanMode || !lastOrderId) {
      setOrderStatus(null);
      return;
    }

    const poll = () => {
      const orderId = localStorage.getItem('legrm_last_order_id');
      if (!orderId) {
        setOrderStatus(null);
        return;
      }
      const orderList = getOrders();
      const currentOrder = orderList.find(o => o.id === orderId);
      if (currentOrder) {
        setOrderStatus(currentOrder.status);
      } else {
        setOrderStatus(null);
      }
    };

    poll();
    const interval = setInterval(poll, 3000);
    window.addEventListener('storage', poll);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', poll);
    };
  }, [scanMode, lastOrderId]);

  const handleConfirmTable = () => {
    if (!tableNumberInput.trim()) {
      alert('Veuillez entrer un numéro de table valide.');
      return;
    }
    localStorage.setItem('tableNumber', tableNumberInput.trim());
    setTableNumber(tableNumberInput.trim());
    setShowTableModal(false);
  };

  const handleNewOrder = () => {
    localStorage.removeItem('legrm_last_order_id');
    setLastOrderId(null);
    setOrderStatus(null);
  };

  const scrollToCategory = (catId: string) => {
    setActiveCategory(catId);
    const element = document.getElementById(catId);
    if (element) {
      // Top spacing offset for header
      const topOffset = 110;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - topOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div style={{ backgroundColor: '#2E3A32', minHeight: '100vh', paddingBottom: '100px' }}>
      
      {/* CategoryNav Sticky Under Top Nav */}
      <div
        style={{
          position: 'sticky',
          top: '64px',
          zIndex: 90,
          backgroundColor: '#2E3A32',
          borderBottom: '1px solid rgba(194, 160, 109, 0.15)',
          padding: '12px 16px',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: '12px',
            overflowX: 'auto',
            whiteSpace: 'nowrap',
            paddingBottom: '4px',
            scrollbarWidth: 'none', // Firefox
          }}
          className="hide-scrollbar"
        >
          {data.categories
            .sort((a, b) => a.order - b.order)
            .map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => scrollToCategory(cat.id)}
                  style={{
                    borderRadius: '20px',
                    padding: '8px 16px',
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    backgroundColor: isActive ? '#C2A06D' : 'rgba(233, 220, 201, 0.1)',
                    color: isActive ? '#231A15' : '#E9DCC9',
                    opacity: isActive ? 1.0 : 0.6,
                    transition: 'all 200ms ease',
                  }}
                >
                  {cat.name}
                </button>
              );
            })}
        </div>
      </div>

      {/* BLOC SUIVI COMMANDE (If on place and order submitted) */}
      {scanMode && lastOrderId && orderStatus && (
        <div
          style={{
            backgroundColor: 'rgba(35, 26, 21, 0.8)',
            borderRadius: '12px',
            border: '1px solid rgba(194, 160, 109, 0.2)',
            margin: '16px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            {orderStatus === 'pending' && (
              <>
                <Clock size={20} className="status-spin" style={{ color: '#E9DCC9', opacity: 0.6 }} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, color: '#E9DCC9', opacity: 0.8 }}>
                  En attente de la cuisine...
                </span>
              </>
            )}
            {orderStatus === 'preparing' && (
              <>
                <Flame size={20} style={{ color: '#C2A06D' }} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, color: '#C2A06D' }}>
                  Votre commande est en préparation
                </span>
              </>
            )}
            {orderStatus === 'ready' && (
              <>
                <div className="pulse-ready-effect" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6px', borderRadius: '50%', backgroundColor: 'rgba(37, 211, 102, 0.1)' }}>
                  <BellRing size={20} style={{ color: '#25D366' }} />
                </div>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 700, color: '#25D366' }}>
                  Votre commande est prête !
                </span>
              </>
            )}
            {orderStatus === 'served' && (
              <>
                <CheckCircle size={20} style={{ color: '#25D366' }} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 700, color: '#25D366' }}>
                  Commande servie · Bon appétit !
                </span>
              </>
            )}
          </div>

          {orderStatus === 'served' && (
            <button
              onClick={handleNewOrder}
              style={{
                backgroundColor: 'rgba(194, 160, 109, 0.2)',
                border: '1px solid #C2A06D',
                color: '#E9DCC9',
                padding: '6px 16px',
                borderRadius: '4px',
                fontSize: '11px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Nouvelle commande
            </button>
          )}
        </div>
      )}

      {/* MENU PRODUCTS LIST BY CATEGORIES */}
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
        {data.categories
          .sort((a, b) => a.order - b.order)
          .map((category) => {
            const categoryItems = data.menu.filter((item) => item.category === category.id && item.available);
            if (categoryItems.length === 0) return null;

            return (
              <div key={category.id} id={category.id} style={{ marginBottom: '40px' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-title)',
                    fontSize: '28px',
                    fontWeight: 400,
                    color: '#C2A06D',
                    marginBottom: '20px',
                    borderBottom: '1px solid rgba(194, 160, 109, 0.15)',
                    paddingBottom: '8px',
                  }}
                >
                  {category.name}
                </h3>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                    gap: '24px',
                  }}
                >
                  {categoryItems.map((item) => {
                    const cartItem = cart.find((i) => i.id === item.id);
                    return (
                      <div
                        key={item.id}
                        style={{
                          backgroundColor: '#2E3A32',
                          border: '1px solid rgba(194, 160, 109, 0.1)',
                          borderRadius: '12px',
                          overflow: 'hidden',
                          display: 'flex',
                          flexDirection: 'column',
                          height: '100%',
                        }}
                      >
                        {/* Image */}
                        {item.image && (
                          <div style={{ height: '180px', width: '100%', overflow: 'hidden' }}>
                            <img
                               src={item.image}
                              alt={item.name}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                              className="premium-image"
                            />
                          </div>
                        )}

                        {/* Details */}
                        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                          <h4
                            style={{
                              fontFamily: 'var(--font-title)',
                              fontSize: '18px',
                              fontWeight: 600,
                              color: '#E9DCC9',
                              marginBottom: '6px',
                            }}
                          >
                            {item.name}
                          </h4>
                          <p
                            style={{
                              fontFamily: 'var(--font-body)',
                              fontSize: '13px',
                              color: '#E9DCC9',
                              opacity: 0.65,
                              lineHeight: '1.5',
                              height: '40px',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              marginBottom: '16px',
                            }}
                          >
                            {item.description}
                          </p>

                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              marginTop: 'auto',
                            }}
                          >
                            <span style={{ fontFamily: 'var(--font-body)', fontSize: '18px', fontWeight: 700, color: '#C2A06D' }}>
                              {item.price.toLocaleString()} FCFA
                            </span>

                            {/* Add button / cart actions */}
                            {cartItem ? (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <button
                                  onClick={() => onDecreaseQty(item.id)}
                                  style={{
                                    width: '28px',
                                    height: '28px',
                                    borderRadius: '50%',
                                    backgroundColor: 'rgba(194, 160, 109, 0.1)',
                                    color: '#C2A06D',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    border: '1px solid #C2A06D',
                                  }}
                                >
                                  <Minus size={14} />
                                </button>
                                <span style={{ fontFamily: 'var(--font-title)', fontSize: '16px', fontWeight: 600, color: '#C2A06D', minWidth: '16px', textAlign: 'center' }}>
                                  {cartItem.qty}
                                </span>
                                <button
                                  onClick={() => onAddToCart(item)}
                                  style={{
                                    width: '28px',
                                    height: '28px',
                                    borderRadius: '50%',
                                    backgroundColor: '#C2A06D',
                                    color: '#231A15',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'transform 150ms ease',
                                  }}
                                  className="plus-spring-btn"
                                >
                                  <Plus size={14} />
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => onAddToCart(item)}
                                style={{
                                  width: '32px',
                                  height: '32px',
                                  borderRadius: '50%',
                                  backgroundColor: '#C2A06D',
                                  color: '#231A15',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  transition: 'transform 150ms ease',
                                }}
                                className="plus-spring-btn"
                              >
                                <Plus size={16} />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
      </div>

      {/* TABLEMODAL (Bloquant scanMode) */}
      {scanMode && showTableModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            style={{
              backgroundColor: '#231A15',
              borderRadius: '16px',
              padding: '40px min(40px, 6vw)',
              maxWidth: '420px',
              width: '100%',
              textAlign: 'center',
              border: '1px solid rgba(194, 160, 109, 0.25)',
              boxShadow: '0 15px 40px rgba(0,0,0,0.5)',
              transform: 'scale(1.0)',
              animation: 'modalScaleIn 300ms ease-out forwards',
            }}
          >
            <div style={{ color: '#C2A06D', marginBottom: '16px' }}>
              <Hash size={40} strokeWidth={1.5} />
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-title)',
                fontSize: '28px',
                fontWeight: 400,
                color: '#E9DCC9',
                marginBottom: '12px',
              }}
            >
              Votre Table
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '14px',
                color: '#E9DCC9',
                opacity: 0.6,
                marginBottom: '24px',
                lineHeight: 1.5,
              }}
            >
              Veuillez indiquer le numéro de votre table pour finaliser l'envoi de vos commandes directement en cuisine.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <input
                type="text"
                pattern="[0-9]*"
                inputMode="numeric"
                value={tableNumberInput}
                onChange={(e) => setTableNumberInput(e.target.value.replace(/\D/g, ''))}
                placeholder="Numéro de table (ex: 8)"
                style={{
                  width: '100%',
                  height: '48px',
                  backgroundColor: 'rgba(233, 220, 201, 0.05)',
                  border: '1px solid rgba(194, 160, 109, 0.3)',
                  borderRadius: '6px',
                  color: '#E9DCC9',
                  textAlign: 'center',
                  fontSize: '18px',
                  fontWeight: 600,
                  outline: 'none',
                }}
              />

              <button
                onClick={handleConfirmTable}
                style={{
                  height: '48px',
                  backgroundColor: '#C2A06D',
                  color: '#231A15',
                  borderRadius: '6px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '13px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  transition: 'background-color 200ms ease',
                }}
              >
                Confirmer la table
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Spring styling for plus button */}
      <style>{`
        .plus-spring-btn:hover {
          transform: scale(1.2);
        }
        .plus-spring-btn:active {
          transform: scale(1.0);
        }

        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }

        @keyframes modalScaleIn {
          from {
            transform: scale(0.92);
            opacity: 0;
          }
          to {
            transform: scale(1.0);
            opacity: 1;
          }
        }

        @keyframes statusSpinAnim {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .status-spin {
          animation: statusSpinAnim 4s linear infinite;
        }
      `}</style>

    </div>
  );
};
