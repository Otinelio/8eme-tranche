import { useState, useEffect } from 'react';
import { Loader } from './components/Loader';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { MenuPage } from './pages/MenuPage';
import { Admin } from './pages/Admin';
import { Cuisine } from './pages/Cuisine';
import { getRestaurantData, getOrders, saveOrders, type Order, type MenuItem } from './data/mockData';
import { Minus, Plus, Trash2, X, MessageCircle, ShoppingCart } from 'lucide-react';

export interface CartItem extends MenuItem {
  qty: number;
}

function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [restaurantData, setRestaurantData] = useState(() => getRestaurantData());

  // Lifted Cart State
  const [cart, setCart] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem('cart');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return [];
      }
    }
    return [];
  });
  const [note, setNote] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [tableNumber, setTableNumber] = useState(() => localStorage.getItem('tableNumber') || '');

  // Listen for navigation state
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    
    // Refresh restaurantData if admin saves parameters
    const handleStorageUpdate = () => {
      setRestaurantData(getRestaurantData());
    };
    window.addEventListener('storage', handleStorageUpdate);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('storage', handleStorageUpdate);
    };
  }, []);

  // Sync cart to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Show loader for 1.2 seconds on first render
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const handleDecreaseQty = (itemId: string) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === itemId);
      if (existing && existing.qty > 1) {
        return prev.map((i) => (i.id === itemId ? { ...i, qty: i.qty - 1 } : i));
      }
      return prev.filter((i) => i.id !== itemId);
    });
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== itemId));
  };

  const handleSendOrder = () => {
    if (cart.length === 0) return;

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const itemsText = cart.map((i) => `- ${i.name} x${i.qty} (${(i.price * i.qty).toLocaleString()} FCFA)`).join('\n');
    const noteText = note.trim() ? `\nNote : ${note.trim()}` : '';

    const scanMode = currentPath === '/menu/scan';

    if (scanMode) {
      const orderId = "order_" + Date.now();
      const newOrder: Order = {
        id: orderId,
        tableNumber: tableNumber || "?",
        items: cart.map((i) => ({
          id: i.id,
          name: i.name,
          qty: i.qty,
          price: i.price,
        })),
        note: note || "",
        total: total,
        status: "pending",
        timestamp: Date.now(),
        statusUpdatedAt: Date.now(),
      };

      const orders = getOrders();
      orders.push(newOrder);
      saveOrders(orders);

      localStorage.setItem('legrm_last_order_id', orderId);
      window.dispatchEvent(new Event('storage'));

      setCart([]);
      setNote('');
      setIsCartOpen(false);

      alert(`Votre commande a été envoyée directement en cuisine !\nVous pouvez suivre son statut en temps réel en haut de la page.`);
    } else {
      // Classic Mode
      const waMessage = `Bonjour La 8ème Tranche, voici ma commande :\n${itemsText}${noteText}\n\nTotal : ${total.toLocaleString()} FCFA`;
      const waUrl = `https://wa.me/${restaurantData.restaurant.whatsapp.replace('+', '')}?text=${encodeURIComponent(waMessage)}`;
      
      setCart([]);
      setNote('');
      setIsCartOpen(false);

      window.open(waUrl, '_blank');
    }
  };

  // Determine if it is a restricted dashboard (Admin or Cuisine) to hide navbar and footer
  const isDashboard = currentPath === '/admin' || currentPath === '/cuisine';

  return (
    <>
      {showLoader && <Loader />}

      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* Render Navbar only for public pages & /menu/scan */}
        {!isDashboard && (
          <Navbar
            currentPath={currentPath}
            onNavigate={navigate}
            whatsappNumber={restaurantData.restaurant.whatsapp}
            cartCount={cart.reduce((sum, item) => sum + item.qty, 0)}
            onOpenCart={() => setIsCartOpen(true)}
            tableNumber={tableNumber}
          />
        )}

        {/* Padding Top offset to clear fixed desktop/mobile navbar */}
        <div style={{ flexGrow: 1, paddingTop: !isDashboard ? '64px' : '0px' }}>
          {currentPath === '/' && (
            <Home restaurant={restaurantData.restaurant} onNavigate={navigate} />
          )}
          {currentPath === '/about' && (
            <About restaurant={restaurantData.restaurant} />
          )}
          {currentPath === '/contact' && (
            <Contact restaurant={restaurantData.restaurant} />
          )}
          {currentPath === '/menu' && (
            <MenuPage
              scanMode={false}
              cart={cart}
              onAddToCart={handleAddToCart}
              onDecreaseQty={handleDecreaseQty}
              setTableNumber={setTableNumber}
            />
          )}
          {currentPath === '/menu/scan' && (
            <MenuPage
              scanMode={true}
              cart={cart}
              onAddToCart={handleAddToCart}
              onDecreaseQty={handleDecreaseQty}
              setTableNumber={setTableNumber}
            />
          )}
          {currentPath === '/admin' && (
            <Admin />
          )}
          {currentPath === '/cuisine' && (
            <Cuisine />
          )}
          
          {/* Fallback for other paths */}
          {![ '/', '/about', '/contact', '/menu', '/menu/scan', '/admin', '/cuisine'].includes(currentPath) && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', textAlign: 'center', color: '#E9DCC9', padding: '0 24px' }}>
              <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '36px', marginBottom: '16px' }}>404 - Page Non Trouvée</h2>
              <button
                onClick={() => navigate('/')}
                style={{
                  backgroundColor: '#C2A06D',
                  color: '#231A15',
                  padding: '10px 24px',
                  borderRadius: '4px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '13px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                Retour à l'accueil
              </button>
            </div>
          )}
        </div>

        {/* Shared Global Cart Drawer Overlay */}
        {isCartOpen && !isDashboard && (
          <>
            {/* Overlay */}
            <div
              onClick={() => setIsCartOpen(false)}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(35, 26, 21, 0.65)',
                zIndex: 999,
              }}
            />

            {/* Drawer */}
            <div
              className="cart-drawer-anim"
              style={{
                position: 'fixed',
                backgroundColor: '#231A15',
                zIndex: 1000,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '20px',
                  borderBottom: '1px solid rgba(194, 160, 109, 0.15)',
                }}
              >
                <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '24px', fontWeight: 400, color: '#E9DCC9' }}>
                  Votre commande
                </h3>
                <button onClick={() => setIsCartOpen(false)} style={{ color: '#E9DCC9', cursor: 'pointer' }}>
                  <X size={24} />
                </button>
              </div>

              {/* List */}
              <div style={{ flexGrow: 1, overflowY: 'auto', padding: '20px' }}>
                {cart.length === 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '16px' }}>
                    <ShoppingCart size={48} style={{ opacity: 0.2, color: '#E9DCC9' }} />
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: '#E9DCC9', opacity: 0.4 }}>
                      Votre panier est vide
                    </p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '12px',
                          borderBottom: '1px solid rgba(194, 160, 109, 0.08)',
                          paddingBottom: '12px',
                        }}
                      >
                        <div style={{ flexGrow: 1 }}>
                          <span style={{ fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 600, color: '#E9DCC9' }}>
                            {item.name}
                          </span>
                          <div style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: '#C2A06D', fontWeight: 700, marginTop: '2px' }}>
                            {(item.price * item.qty).toLocaleString()} FCFA
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <button
                            onClick={() => handleDecreaseQty(item.id)}
                            style={{
                              width: '24px',
                              height: '24px',
                              borderRadius: '50%',
                              backgroundColor: 'rgba(233, 220, 201, 0.05)',
                              color: '#E9DCC9',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              border: '1px solid rgba(233, 220, 201, 0.2)',
                              cursor: 'pointer',
                            }}
                          >
                            <Minus size={12} />
                          </button>
                          <span style={{ fontFamily: 'var(--font-title)', fontSize: '15px', color: '#E9DCC9', minWidth: '14px', textAlign: 'center' }}>
                            {item.qty}
                          </span>
                          <button
                            onClick={() => handleAddToCart(item)}
                            style={{
                              width: '24px',
                              height: '24px',
                              borderRadius: '50%',
                              backgroundColor: '#C2A06D',
                              color: '#231A15',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                            }}
                          >
                            <Plus size={12} />
                          </button>
                          <button
                            onClick={() => handleRemoveFromCart(item.id)}
                            style={{ color: '#A25B39', marginLeft: '6px', cursor: 'pointer' }}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Note and Footer */}
              {cart.length > 0 && (
                <div
                  style={{
                    padding: '20px',
                    borderTop: '1px solid rgba(194, 160, 109, 0.15)',
                    backgroundColor: '#1E1612',
                  }}
                >
                  <div style={{ marginBottom: '16px' }}>
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Note pour la cuisine (allergies, sans piment...)"
                      style={{
                        width: '100%',
                        height: '60px',
                        backgroundColor: 'transparent',
                        border: 'none',
                        borderBottom: '1px solid rgba(162, 91, 57, 0.4)',
                        color: '#E9DCC9',
                        fontSize: '13px',
                        fontFamily: 'var(--font-body)',
                        outline: 'none',
                        resize: 'none',
                      }}
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: '#E9DCC9', opacity: 0.8 }}>
                      Total
                    </span>
                    <span style={{ fontFamily: 'var(--font-title)', fontSize: '22px', fontWeight: 700, color: '#C2A06D' }}>
                      {cart.reduce((sum, item) => sum + item.price * item.qty, 0).toLocaleString()} FCFA
                    </span>
                  </div>

                  <button
                    onClick={handleSendOrder}
                    style={{
                      width: '100%',
                      height: '52px',
                      backgroundColor: '#25D366',
                      color: '#FFF',
                      fontFamily: 'var(--font-body)',
                      fontSize: '13px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                    }}
                  >
                    <MessageCircle size={18} />
                    Envoyer la commande
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {/* Render Footer only for public pages & /menu/scan */}
        {!isDashboard && <Footer restaurant={restaurantData.restaurant} />}
      </div>
    </>
  );
}

export default App;
