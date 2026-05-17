import React, { useState, useEffect, useRef } from 'react';
import {
  LogOut,
  Clock,
  Flame,
  BellRing,
  CheckCircle,
  AlertCircle,
  Archive,
  X
} from 'lucide-react';
import {
  type Order,
  getOrders,
  saveOrders
} from '../data/mockData';

const CUISINE_PASSWORD = "cuisine2025"; // À changer par la brigade avant déploiement

interface ToastMessage {
  id: string;
  message: string;
}

export const Cuisine: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [orders, setOrders] = useState<Order[]>([]);
  const [currentTimeStr, setCurrentTimeStr] = useState('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const knownOrderIdsRef = useRef<Set<string>>(new Set());

  // Web Audio double beep sound
  const playOrderBeep = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.4);
    } catch (e) {}
  };

  const triggerDoubleBeep = () => {
    playOrderBeep();
    setTimeout(playOrderBeep, 250);
  };

  // Auth check on mount
  useEffect(() => {
    const auth = localStorage.getItem('cuisineAuth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // Update clock every second
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hrs = now.getHours().toString().padStart(2, '0');
      const mins = now.getMinutes().toString().padStart(2, '0');
      setCurrentTimeStr(`${hrs}:${mins}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Polling orders & checking for new ones to trigger double beep and toast
  useEffect(() => {
    if (!isAuthenticated) return;

    const checkNewOrders = () => {
      const currentOrders = getOrders();
      setOrders(currentOrders);

      // Check if there are new orders that we haven't seen yet
      let hasNew = false;
      const seenIds = knownOrderIdsRef.current;

      currentOrders.forEach((o) => {
        if (!seenIds.has(o.id)) {
          seenIds.add(o.id);
          // Only notify for orders that are pending and created in the last 15 seconds (to avoid spamming old history on load)
          if (o.status === 'pending' && Date.now() - o.timestamp < 15000) {
            hasNew = true;
            addToast(`Nouvelle commande · Table ${o.tableNumber} · ${o.items.reduce((s, i) => s + i.qty, 0)} article(s)`);
          }
        }
      });

      if (hasNew) {
        triggerDoubleBeep();
      }
    };

    // Initialize set of already existing orders on load
    const initialOrders = getOrders();
    initialOrders.forEach((o) => knownOrderIdsRef.current.add(o.id));
    setOrders(initialOrders);

    const interval = setInterval(checkNewOrders, 3000);
    window.addEventListener('storage', checkNewOrders);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', checkNewOrders);
    };
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === CUISINE_PASSWORD) {
      localStorage.setItem('cuisineAuth', 'true');
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Mot de passe incorrect.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('cuisineAuth');
    setIsAuthenticated(false);
    setPassword('');
  };

  // Toast builder
  const addToast = (message: string) => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev.slice(-2), { id, message }]); // keep max 3 toasts
    setTimeout(() => {
      removeToast(id);
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    const updatedOrders = getOrders().map((o) => {
      if (o.id === orderId) {
        return {
          ...o,
          status: newStatus,
          statusUpdatedAt: Date.now()
        };
      }
      return o;
    });
    saveOrders(updatedOrders);
    setOrders(updatedOrders);
  };

  // Archive served orders older than 2 hours
  const handleArchiveServed = () => {
    const cutoff = Date.now() - 2 * 60 * 60 * 1000;
    const filteredOrders = getOrders().filter((o) => {
      return !(o.status === 'served' && o.statusUpdatedAt < cutoff);
    });
    saveOrders(filteredOrders);
    setOrders(filteredOrders);
    alert("Commandes servies il y a plus de 2 heures ont été archivées.");
  };

  // Get elapsed minutes
  const getElapsedString = (timestamp: number) => {
    const elapsedMs = Date.now() - timestamp;
    const elapsedMins = Math.floor(elapsedMs / 60000);
    if (elapsedMins < 1) {
      return "il y a moins d'une min";
    }
    return `il y a ${elapsedMins} min`;
  };

  // Custom border left color and urgent text styling according to elapsed time
  const getCardTimeSeverity = (timestamp: number) => {
    const elapsedMs = Date.now() - timestamp;
    const elapsedMins = Math.floor(elapsedMs / 60000);

    if (elapsedMins >= 20) {
      return { border: '3px solid #5E2A2A', urgentText: true }; // Urgent red
    }
    if (elapsedMins >= 10) {
      return { border: '3px solid #E8883A', urgentText: false }; // Warning orange
    }
    return { border: '', urgentText: false }; // Default neutral
  };

  // Filter column items
  const pendingOrders = orders.filter((o) => o.status === 'pending');
  const preparingOrders = orders.filter((o) => o.status === 'preparing');
  const readyOrders = orders.filter((o) => o.status === 'ready');
  // served: only display 10 most recent
  const servedOrders = orders
    .filter((o) => o.status === 'served')
    .sort((a, b) => b.statusUpdatedAt - a.statusUpdatedAt)
    .slice(0, 10);

  // Active orders count (pending + preparing)
  const activeOrdersCount = pendingOrders.length + preparingOrders.length;

  // --- RENDER LOGIN SCREEN ---
  if (!isAuthenticated) {
    return (
      <div
        style={{
          minHeight: '100vh',
          backgroundColor: '#2E3A32',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
        }}
      >
        <div
          style={{
            backgroundColor: '#231A15',
            borderRadius: '12px',
            border: '1px solid rgba(194, 160, 109, 0.3)',
            padding: '40px min(40px, 6vw)',
            maxWidth: '420px',
            width: '100%',
            textAlign: 'center',
            boxShadow: '0 15px 40px rgba(0, 0, 0, 0.4)',
          }}
        >
          <h1
            style={{
              fontFamily: 'var(--font-title)',
              fontSize: '32px',
              fontWeight: 300,
              color: '#E9DCC9',
              marginBottom: '28px',
            }}
          >
            Interface Cuisine
          </h1>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Code d'accès"
              style={{
                width: '100%',
                height: '52px',
                backgroundColor: 'rgba(233, 220, 201, 0.08)',
                border: '1px solid rgba(194, 160, 109, 0.3)',
                borderRadius: '8px',
                fontFamily: 'var(--font-body)',
                fontSize: '15px',
                textAlign: 'center',
                color: '#E9DCC9',
                outline: 'none',
              }}
              required
            />
            {loginError && (
              <span style={{ display: 'block', color: '#A25B39', fontSize: '13px', marginTop: '-8px' }}>
                {loginError}
              </span>
            )}

            <button
              type="submit"
              style={{
                width: '100%',
                height: '52px',
                backgroundColor: '#C2A06D',
                color: '#231A15',
                borderRadius: '8px',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                transition: 'background-color 200ms ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#A25B39')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#C2A06D')}
            >
              Entrer en cuisine
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- RENDER BRIGADE INTERFACE ---
  return (
    <div style={{ backgroundColor: '#2E3A32', minHeight: '100vh', paddingBottom: '40px' }}>
      
      {/* Toast Notification Container */}
      <div
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          maxWidth: '350px',
          width: '100%',
        }}
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            style={{
              backgroundColor: '#231A15',
              borderLeft: '4px solid #C2A06D',
              borderRadius: '8px',
              padding: '16px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              animation: 'toastSlideIn 300ms ease-out forwards',
            }}
          >
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#E9DCC9', margin: 0 }}>
              {toast.message}
            </p>
            <button onClick={() => removeToast(toast.id)} style={{ color: '#E9DCC9', opacity: 0.5, padding: '4px' }}>
              <X size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* Topbar Cuisine */}
      <header
        style={{
          height: '56px',
          backgroundColor: '#231A15',
          borderBottom: '1px solid rgba(194, 160, 109, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 20px',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        {/* Left */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#C2A06D' }}>
            Cuisine
          </span>
          <div
            style={{
              backgroundColor: '#C2A06D',
              color: '#231A15',
              fontFamily: 'var(--font-body)',
              fontSize: '11px',
              fontWeight: 700,
              padding: '2px 8px',
              borderRadius: '12px',
            }}
          >
            {activeOrdersCount} actives
          </div>
        </div>

        {/* Center */}
        <div style={{ fontFamily: 'var(--font-title)', fontSize: '28px', color: '#E9DCC9', fontWeight: 300 }}>
          {currentTimeStr}
        </div>

        {/* Right */}
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <button
            onClick={handleArchiveServed}
            style={{ color: '#E9DCC9', opacity: 0.7, display: 'flex', alignItems: 'center', gap: '6px' }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '1.0')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.7')}
            title="Archiver les commandes servies"
          >
            <Archive size={18} />
            <span style={{ fontSize: '12px', fontFamily: 'var(--font-body)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Archiver</span>
          </button>

          <button
            onClick={handleLogout}
            style={{ color: '#A25B39', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <LogOut size={18} />
          </button>
        </div>
      </header>

      {/* KANBAN LAYOUT */}
      <div
        className="cuisine-kanban"
        style={{
          display: 'grid',
          gap: '20px',
          padding: '20px',
        }}
      >
        
        {/* COL 1: EN ATTENTE */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '400px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#231A15', borderLeft: '3px solid #C2A06D', padding: '12px 16px', borderRadius: '4px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: '#C2A06D' }}>
              <Clock size={16} />
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                En attente
              </span>
            </div>
            <div style={{ backgroundColor: 'rgba(194, 160, 109, 0.1)', color: '#C2A06D', padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 700 }}>
              {pendingOrders.length}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {pendingOrders.map((o) => {
              const severity = getCardTimeSeverity(o.timestamp);
              return (
                <div
                  key={o.id}
                  style={{
                    backgroundColor: '#1A1208',
                    borderLeft: severity.border || '3px solid #C2A06D',
                    borderRadius: '8px',
                    padding: '16px',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                    animation: 'cardEnter 300ms cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <span style={{ fontFamily: 'var(--font-title)', fontSize: '28px', color: '#E9DCC9', lineHeight: 1.0 }}>
                      Table {o.tableNumber}
                    </span>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: severity.urgentText ? '#A25B39' : '#E9DCC9', opacity: 0.5, fontWeight: severity.urgentText ? 700 : 400 }}>
                      {getElapsedString(o.timestamp)}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
                    {o.items.map((it, idx) => (
                      <div key={idx} style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: '#E9DCC9' }}>
                        {it.qty}x <span style={{ fontWeight: 600 }}>{it.name}</span>
                      </div>
                    ))}
                  </div>

                  {o.note && (
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '6px', padding: '10px', display: 'flex', gap: '8px', alignItems: 'flex-start', marginBottom: '16px' }}>
                      <AlertCircle size={14} style={{ color: '#C2A06D', marginTop: '2px' }} />
                      <p style={{ fontFamily: 'var(--font-title)', fontStyle: 'italic', fontSize: '13px', color: '#E9DCC9', lineHeight: '1.4', margin: 0 }}>
                        "{o.note}"
                      </p>
                    </div>
                  )}

                  <button
                    onClick={() => updateOrderStatus(o.id, 'preparing')}
                    style={{
                      width: '100%',
                      height: '40px',
                      backgroundColor: '#C2A06D',
                      color: '#231A15',
                      fontFamily: 'var(--font-body)',
                      fontSize: '12px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      borderRadius: '6px',
                    }}
                  >
                    Prendre en charge
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* COL 2: EN PREPARATION */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '400px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#231A15', borderLeft: '3px solid #E8883A', padding: '12px 16px', borderRadius: '4px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: '#E8883A' }}>
              <Flame size={16} />
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                En préparation
              </span>
            </div>
            <div style={{ backgroundColor: 'rgba(232, 136, 58, 0.1)', color: '#E8883A', padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 700 }}>
              {preparingOrders.length}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {preparingOrders.map((o) => {
              const severity = getCardTimeSeverity(o.timestamp);
              return (
                <div
                  key={o.id}
                  style={{
                    backgroundColor: '#1A1208',
                    borderLeft: severity.border || '3px solid #E8883A',
                    borderRadius: '8px',
                    padding: '16px',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <span style={{ fontFamily: 'var(--font-title)', fontSize: '28px', color: '#E9DCC9', lineHeight: 1.0 }}>
                      Table {o.tableNumber}
                    </span>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: severity.urgentText ? '#A25B39' : '#E9DCC9', opacity: 0.5, fontWeight: severity.urgentText ? 700 : 400 }}>
                      {getElapsedString(o.timestamp)}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
                    {o.items.map((it, idx) => (
                      <div key={idx} style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: '#E9DCC9' }}>
                        {it.qty}x <span style={{ fontWeight: 600 }}>{it.name}</span>
                      </div>
                    ))}
                  </div>

                  {o.note && (
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '6px', padding: '10px', display: 'flex', gap: '8px', alignItems: 'flex-start', marginBottom: '16px' }}>
                      <AlertCircle size={14} style={{ color: '#C2A06D', marginTop: '2px' }} />
                      <p style={{ fontFamily: 'var(--font-title)', fontStyle: 'italic', fontSize: '13px', color: '#E9DCC9', lineHeight: '1.4', margin: 0 }}>
                        "{o.note}"
                      </p>
                    </div>
                  )}

                  <button
                    onClick={() => updateOrderStatus(o.id, 'ready')}
                    style={{
                      width: '100%',
                      height: '40px',
                      backgroundColor: '#25D366',
                      color: '#FFF',
                      fontFamily: 'var(--font-body)',
                      fontSize: '12px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      borderRadius: '6px',
                    }}
                  >
                    Commande prête
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* COL 3: PRET */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '400px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#231A15', borderLeft: '3px solid #25D366', padding: '12px 16px', borderRadius: '4px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: '#25D366' }}>
              <BellRing size={16} />
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Prêt
              </span>
            </div>
            <div style={{ backgroundColor: 'rgba(37, 211, 102, 0.1)', color: '#25D366', padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 700 }}>
              {readyOrders.length}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {readyOrders.map((o) => {
              const severity = getCardTimeSeverity(o.timestamp);
              return (
                <div
                  key={o.id}
                  style={{
                    backgroundColor: '#1A1208',
                    borderLeft: severity.border || '3px solid #25D366',
                    borderRadius: '8px',
                    padding: '16px',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <span style={{ fontFamily: 'var(--font-title)', fontSize: '28px', color: '#E9DCC9', lineHeight: 1.0 }}>
                      Table {o.tableNumber}
                    </span>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: severity.urgentText ? '#A25B39' : '#E9DCC9', opacity: 0.5, fontWeight: severity.urgentText ? 700 : 400 }}>
                      {getElapsedString(o.timestamp)}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
                    {o.items.map((it, idx) => (
                      <div key={idx} style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: '#E9DCC9' }}>
                        {it.qty}x <span style={{ fontWeight: 600 }}>{it.name}</span>
                      </div>
                    ))}
                  </div>

                  {o.note && (
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '6px', padding: '10px', display: 'flex', gap: '8px', alignItems: 'flex-start', marginBottom: '16px' }}>
                      <AlertCircle size={14} style={{ color: '#C2A06D', marginTop: '2px' }} />
                      <p style={{ fontFamily: 'var(--font-title)', fontStyle: 'italic', fontSize: '13px', color: '#E9DCC9', lineHeight: '1.4', margin: 0 }}>
                        "{o.note}"
                      </p>
                    </div>
                  )}

                  <button
                    onClick={() => updateOrderStatus(o.id, 'served')}
                    style={{
                      width: '100%',
                      height: '40px',
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      color: '#E9DCC9',
                      fontFamily: 'var(--font-body)',
                      fontSize: '12px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      borderRadius: '6px',
                    }}
                  >
                    Marquer servie
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* COL 4: SERVI */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '400px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#231A15', borderLeft: '3px solid #666666', padding: '12px 16px', borderRadius: '4px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: '#888' }}>
              <CheckCircle size={16} />
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Servi
              </span>
            </div>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: '#888', padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 700 }}>
              {servedOrders.length}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', opacity: 0.5 }}>
            {servedOrders.map((o) => (
              <div
                key={o.id}
                style={{
                  backgroundColor: '#1A1208',
                  borderLeft: '3px solid #666666',
                  borderRadius: '8px',
                  padding: '16px',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <span style={{ fontFamily: 'var(--font-title)', fontSize: '24px', color: '#E9DCC9', lineHeight: 1.0 }}>
                    Table {o.tableNumber}
                  </span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: '#E9DCC9', opacity: 0.5 }}>
                    {getElapsedString(o.timestamp)}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {o.items.map((it, idx) => (
                    <div key={idx} style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#E9DCC9' }}>
                      {it.qty}x {it.name}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @keyframes toastSlideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes cardEnter {
          from {
            transform: translateX(-20px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        /* Responsive Kanban Board Grid */
        @media (min-width: 1025px) {
          .cuisine-kanban {
            grid-template-columns: repeat(4, 1fr) !important;
          }
        }
        @media (max-width: 1024px) and (min-width: 769px) {
          .cuisine-kanban {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 768px) {
          .cuisine-kanban {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

    </div>
  );
};
