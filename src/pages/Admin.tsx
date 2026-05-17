import React, { useState, useEffect } from 'react';
import {
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Save,
  Download,
  ArrowUp,
  ArrowDown,
  Check,
  X,
  RefreshCw
} from 'lucide-react';
import {
  type MenuItem,
  type Category,
  type RestaurantInfo,
  getRestaurantData,
  saveRestaurantData,
  DEFAULT_DATA
} from '../data/mockData';

const ADMIN_PASSWORD = "admin2025"; // À changer par le restaurateur avant le déploiement

export const Admin: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // App Data State
  const [data, setData] = useState(() => getRestaurantData());
  const [activeTab, setActiveTab] = useState<'menu' | 'categories' | 'settings' | 'export'>('menu');

  // Form States - Menu Item
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [showItemForm, setShowItemForm] = useState(false);
  const [itemName, setItemName] = useState('');
  const [itemDescription, setItemDescription] = useState('');
  const [itemPrice, setItemPrice] = useState('');
  const [itemCategory, setItemCategory] = useState('');
  const [itemImage, setItemImage] = useState('');
  const [itemAvailable, setItemAvailable] = useState(true);

  // Form States - Category
  const [newCatName, setNewCatName] = useState('');
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [editingCatName, setEditingCatName] = useState('');

  // Settings State
  const [restName, setRestName] = useState('');
  const [restTagline, setRestTagline] = useState('');
  const [restWhatsapp, setRestWhatsapp] = useState('');
  const [restAddress, setRestAddress] = useState('');
  const [restHours, setRestHours] = useState('');
  const [restInstagram, setRestInstagram] = useState('');
  const [restFacebook, setRestFacebook] = useState('');

  // Load auth state and settings on mount
  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }

    const restInfo = data.restaurant;
    setRestName(restInfo.name);
    setRestTagline(restInfo.tagline || '');
    setRestWhatsapp(restInfo.whatsapp);
    setRestAddress(restInfo.address);
    setRestHours(restInfo.hours);
    setRestInstagram(restInfo.instagram || '');
    setRestFacebook(restInfo.facebook || '');
  }, [data]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      localStorage.setItem('adminAuth', 'true');
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Mot de passe incorrect.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    setIsAuthenticated(false);
    setPassword('');
  };

  // --- MENU ITEM ACTIONS ---
  const openAddItemForm = () => {
    setEditingItem(null);
    setItemName('');
    setItemDescription('');
    setItemPrice('');
    setItemCategory(data.categories[0]?.id || '');
    setItemImage('');
    setItemAvailable(true);
    setShowItemForm(true);
  };

  const openEditItemForm = (item: MenuItem) => {
    setEditingItem(item);
    setItemName(item.name);
    setItemDescription(item.description);
    setItemPrice(item.price.toString());
    setItemCategory(item.category);
    setItemImage(item.image);
    setItemAvailable(item.available);
    setShowItemForm(true);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName || !itemPrice || !itemCategory) {
      alert("Veuillez remplir le nom, le prix et la catégorie.");
      return;
    }

    const priceNum = parseInt(itemPrice);
    if (isNaN(priceNum)) {
      alert("Veuillez entrer un prix valide.");
      return;
    }

    let updatedMenu = [...data.menu];

    if (editingItem) {
      // Modify
      updatedMenu = updatedMenu.map((item) =>
        item.id === editingItem.id
          ? {
              ...item,
              name: itemName,
              description: itemDescription,
              price: priceNum,
              category: itemCategory,
              image: itemImage,
              available: itemAvailable,
            }
          : item
      );
    } else {
      // Add
      const newItem: MenuItem = {
        id: 'item_' + Date.now(),
        name: itemName,
        description: itemDescription,
        price: priceNum,
        category: itemCategory,
        image: itemImage,
        available: itemAvailable,
      };
      updatedMenu.push(newItem);
    }

    const updatedData = { ...data, menu: updatedMenu };
    setData(updatedData);
    saveRestaurantData(updatedData);
    setShowItemForm(false);
    setEditingItem(null);
  };

  const handleDeleteItem = (itemId: string) => {
    if (window.confirm("Confirmer la suppression de ce plat ?")) {
      const updatedMenu = data.menu.filter((item) => item.id !== itemId);
      const updatedData = { ...data, menu: updatedMenu };
      setData(updatedData);
      saveRestaurantData(updatedData);
    }
  };

  const handleToggleAvailable = (itemId: string) => {
    const updatedMenu = data.menu.map((item) =>
      item.id === itemId ? { ...item, available: !item.available } : item
    );
    const updatedData = { ...data, menu: updatedMenu };
    setData(updatedData);
    saveRestaurantData(updatedData);
  };

  // --- CATEGORY ACTIONS ---
  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    const newOrder = data.categories.length > 0
      ? Math.max(...data.categories.map(c => c.order)) + 1
      : 1;

    const newCat: Category = {
      id: 'cat_' + Date.now(),
      name: newCatName.trim(),
      order: newOrder
    };

    const updatedCats = [...data.categories, newCat];
    const updatedData = { ...data, categories: updatedCats };
    setData(updatedData);
    saveRestaurantData(updatedData);
    setNewCatName('');
  };

  const handleRenameCategory = (catId: string) => {
    if (!editingCatName.trim()) return;
    const updatedCats = data.categories.map((c) =>
      c.id === catId ? { ...c, name: editingCatName.trim() } : c
    );
    const updatedData = { ...data, categories: updatedCats };
    setData(updatedData);
    saveRestaurantData(updatedData);
    setEditingCatId(null);
    setEditingCatName('');
  };

  const handleDeleteCategory = (catId: string) => {
    const platCount = data.menu.filter((i) => i.category === catId).length;
    if (platCount > 0) {
      alert(`Impossible de supprimer cette catégorie car elle contient ${platCount} plats. Supprimez ou changez la catégorie de ces plats d'abord.`);
      return;
    }

    if (window.confirm("Confirmer la suppression de cette catégorie ?")) {
      const updatedCats = data.categories.filter((c) => c.id !== catId);
      const updatedData = { ...data, categories: updatedCats };
      setData(updatedData);
      saveRestaurantData(updatedData);
    }
  };

  const handleMoveCategory = (index: number, direction: 'up' | 'down') => {
    const updatedCats = [...data.categories].sort((a, b) => a.order - b.order);
    if (direction === 'up' && index > 0) {
      // Swap order attributes
      const temp = updatedCats[index].order;
      updatedCats[index].order = updatedCats[index - 1].order;
      updatedCats[index - 1].order = temp;
    } else if (direction === 'down' && index < updatedCats.length - 1) {
      const temp = updatedCats[index].order;
      updatedCats[index].order = updatedCats[index + 1].order;
      updatedCats[index + 1].order = temp;
    }

    const updatedData = { ...data, categories: updatedCats };
    setData(updatedData);
    saveRestaurantData(updatedData);
  };

  // --- SETTINGS ACTIONS ---
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!restName || !restWhatsapp || !restAddress || !restHours) {
      alert("Veuillez remplir le nom, WhatsApp, l'adresse et les horaires.");
      return;
    }

    const updatedInfo: RestaurantInfo = {
      name: restName,
      tagline: restTagline,
      whatsapp: restWhatsapp,
      address: restAddress,
      hours: restHours,
      instagram: restInstagram,
      facebook: restFacebook,
    };

    const updatedData = { ...data, restaurant: updatedInfo };
    setData(updatedData);
    saveRestaurantData(updatedData);
    alert("Paramètres sauvegardés avec succès !");
  };

  // --- EXPORT / IMPORT ACTIONS ---
  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    alert("Config JSON copiée dans le presse-papiers !");
  };

  const handleResetDefault = () => {
    if (window.confirm("Voulez-vous vraiment réinitialiser tout le site avec les données par défaut ? Vos modifications actuelles seront écrasées !")) {
      setData(DEFAULT_DATA);
      saveRestaurantData(DEFAULT_DATA);
      alert("Données réinitialisées !");
    }
  };

  // --- RENDER LOGIN SCREEN ---
  if (!isAuthenticated) {
    return (
      <div
        style={{
          minHeight: '100vh',
          backgroundColor: '#F8F9FA',
          color: '#1A1A1A',
          fontFamily: 'var(--font-admin)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
        }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
            padding: '40px 32px',
            maxWidth: '400px',
            width: '100%',
            border: '1px solid #E5E4E7',
          }}
        >
          <h1
            style={{
              fontSize: '24px',
              fontWeight: 600,
              textAlign: 'center',
              marginBottom: '8px',
              color: '#2C3E50',
            }}
          >
            Administration
          </h1>
          <p style={{ fontSize: '14px', color: '#666', textAlign: 'center', marginBottom: '32px' }}>
            La 8ème Tranche · Lomé
          </p>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  color: '#555',
                  display: 'block',
                  marginBottom: '6px',
                }}
              >
                Mot de passe admin
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Entrez le mot de passe"
                style={{
                  width: '100%',
                  height: '44px',
                  padding: '0 12px',
                  borderRadius: '4px',
                  border: '1px solid #CCC',
                  fontSize: '14px',
                  outline: 'none',
                }}
                required
              />
              {loginError && (
                <span style={{ display: 'block', color: '#D9534F', fontSize: '12px', marginTop: '6px' }}>
                  {loginError}
                </span>
              )}
            </div>

            <button
              type="submit"
              style={{
                height: '44px',
                backgroundColor: '#2C3E50',
                color: '#FFF',
                fontWeight: 600,
                borderRadius: '4px',
                fontSize: '14px',
                transition: 'background-color 200ms ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1A252F')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#2C3E50')}
            >
              Se connecter
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- RENDER ADMIN DASHBOARD ---
  return (
    <div className="admin-theme" style={{ display: 'flex', flexDirection: 'column' }}>
      
      {/* Topbar Admin */}
      <header
        style={{
          height: '56px',
          backgroundColor: '#2C3E50',
          color: '#FFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
        }}
      >
        <span style={{ fontSize: '14px', fontWeight: 600, letterSpacing: '0.04em' }}>
          DASHBOARD — LA 8EME TRANCHE
        </span>

        <button
          onClick={handleLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#FFF',
            opacity: 0.8,
            fontSize: '13px',
            fontWeight: 500,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '1.0')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.8')}
        >
          <LogOut size={16} />
          <span>Déconnexion</span>
        </button>
      </header>

      {/* Tabs Menu */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #E5E4E7',
          display: 'flex',
          gap: '24px',
          padding: '0 24px',
          overflowX: 'auto',
        }}
      >
        {(['menu', 'categories', 'settings', 'export'] as const).map((tab) => {
          const isActive = activeTab === tab;
          const label =
            tab === 'menu'
              ? 'Plats'
              : tab === 'categories'
              ? 'Catégories'
              : tab === 'settings'
              ? 'Infos Restaurant'
              : 'Export Config';

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '16px 0',
                fontSize: '13px',
                fontWeight: 600,
                color: isActive ? '#2C3E50' : '#666',
                borderBottom: isActive ? '3px solid #2C3E50' : '3px solid transparent',
                transition: 'all 200ms ease',
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Dashboard Main Workspace */}
      <main style={{ flexGrow: 1, padding: '24px', maxWidth: '1200px', width: '100%', margin: '0 auto' }}>
        
        {/* TAB 1: MENU PLATS LIST */}
        {activeTab === 'menu' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#1A1A1A' }}>Catalogue des Plats</h2>
              <button
                onClick={openAddItemForm}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#2C3E50',
                  color: '#FFF',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                <Plus size={16} />
                <span>Ajouter un plat</span>
              </button>
            </div>

            {/* ITEM MODAL FORM */}
            {showItemForm && (
              <div
                style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  zIndex: 999,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '16px',
                }}
              >
                <div
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '8px',
                    padding: '24px',
                    maxWidth: '500px',
                    width: '100%',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                    maxHeight: '90vh',
                    overflowY: 'auto',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#2C3E50' }}>
                      {editingItem ? 'Modifier le plat' : 'Ajouter un nouveau plat'}
                    </h3>
                    <button onClick={() => setShowItemForm(false)} style={{ color: '#666' }}>
                      <X size={20} />
                    </button>
                  </div>

                  <form onSubmit={handleSaveItem} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                        Nom du plat *
                      </label>
                      <input
                        type="text"
                        value={itemName}
                        onChange={(e) => setItemName(e.target.value)}
                        style={{ width: '100%', height: '38px', padding: '0 10px', borderRadius: '4px', border: '1px solid #CCC', outline: 'none' }}
                        required
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                        Description
                      </label>
                      <textarea
                        value={itemDescription}
                        onChange={(e) => setItemDescription(e.target.value)}
                        style={{ width: '100%', height: '70px', padding: '10px', borderRadius: '4px', border: '1px solid #CCC', outline: 'none', resize: 'none' }}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                          Prix (FCFA) *
                        </label>
                        <input
                          type="number"
                          value={itemPrice}
                          onChange={(e) => setItemPrice(e.target.value)}
                          style={{ width: '100%', height: '38px', padding: '0 10px', borderRadius: '4px', border: '1px solid #CCC', outline: 'none' }}
                          required
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                          Catégorie *
                        </label>
                        <select
                          value={itemCategory}
                          onChange={(e) => setItemCategory(e.target.value)}
                          style={{ width: '100%', height: '38px', padding: '0 10px', borderRadius: '4px', border: '1px solid #CCC', outline: 'none' }}
                          required
                        >
                          {data.categories.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                        URL de l'image (Unsplash ou autre)
                      </label>
                      <input
                        type="text"
                        value={itemImage}
                        onChange={(e) => setItemImage(e.target.value)}
                        placeholder="https://images.unsplash.com/photo-..."
                        style={{ width: '100%', height: '38px', padding: '0 10px', borderRadius: '4px', border: '1px solid #CCC', outline: 'none' }}
                      />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input
                        type="checkbox"
                        id="itemAvailable"
                        checked={itemAvailable}
                        onChange={(e) => setItemAvailable(e.target.checked)}
                      />
                      <label htmlFor="itemAvailable" style={{ fontSize: '13px', fontWeight: 500, color: '#555' }}>
                        Disponible en cuisine
                      </label>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                      <button
                        type="button"
                        onClick={() => setShowItemForm(false)}
                        style={{ flex: 1, height: '40px', border: '1px solid #CCC', borderRadius: '4px', fontWeight: 600, fontSize: '13px' }}
                      >
                        Annuler
                      </button>
                      <button
                        type="submit"
                        style={{ flex: 1, height: '40px', backgroundColor: '#2C3E50', color: '#FFF', borderRadius: '4px', fontWeight: 600, fontSize: '13px' }}
                      >
                        Enregistrer
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* List Grouped by Category */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {data.categories
                .sort((a, b) => a.order - b.order)
                .map((cat) => {
                  const catItems = data.menu.filter((item) => item.category === cat.id);
                  return (
                    <div key={cat.id} style={{ backgroundColor: '#FFFFFF', borderRadius: '6px', border: '1px solid #E5E4E7', padding: '20px' }}>
                      <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#2C3E50', borderBottom: '1px solid #F1F1F1', paddingBottom: '10px', marginBottom: '16px' }}>
                        {cat.name} ({catItems.length})
                      </h3>

                      {catItems.length === 0 ? (
                        <p style={{ fontSize: '13px', color: '#888', fontStyle: 'italic' }}>
                          Aucun plat dans cette catégorie.
                        </p>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          {catItems.map((item) => (
                            <div
                              key={item.id}
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: '16px',
                                padding: '12px',
                                borderRadius: '4px',
                                border: '1px solid #F1F1F1',
                                backgroundColor: item.available ? 'transparent' : '#FAF8F8',
                              }}
                            >
                              {/* Left Info */}
                              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexGrow: 1 }}>
                                {item.image && (
                                  <img
                                    src={item.image}
                                    alt={item.name}
                                    style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '4px' }}
                                  />
                                )}
                                <div>
                                  <span style={{ fontSize: '14px', fontWeight: 600, color: item.available ? '#1A1A1A' : '#888' }}>
                                    {item.name}
                                  </span>
                                  <span style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#C2A06D', marginTop: '2px' }}>
                                    {item.price.toLocaleString()} FCFA
                                  </span>
                                </div>
                              </div>

                              {/* Right Actions */}
                              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                {/* Switch toggle available */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                  <span style={{ fontSize: '12px', fontWeight: 500, color: item.available ? '#25D366' : '#888' }}>
                                    {item.available ? 'Disponible' : 'Indisponible'}
                                  </span>
                                  <label className="admin-switch">
                                    <input
                                      type="checkbox"
                                      checked={item.available}
                                      onChange={() => handleToggleAvailable(item.id)}
                                    />
                                    <span className="admin-slider" />
                                  </label>
                                </div>

                                <button
                                  onClick={() => openEditItemForm(item)}
                                  style={{ color: '#2C3E50', display: 'flex', alignItems: 'center' }}
                                >
                                  <Pencil size={16} />
                                </button>
                                <button
                                  onClick={() => handleDeleteItem(item.id)}
                                  style={{ color: '#A25B39', display: 'flex', alignItems: 'center' }}
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* TAB 2: CATEGORIES LIST */}
        {activeTab === 'categories' && (
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: '6px', border: '1px solid #E5E4E7', padding: '24px', maxWidth: '600px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 600, color: '#2C3E50', marginBottom: '20px' }}>
              Gestion des Catégories
            </h2>

            {/* Add Cat Form */}
            <form onSubmit={handleAddCategory} style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              <input
                type="text"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="Nom de la nouvelle catégorie"
                style={{ flexGrow: 1, height: '38px', padding: '0 10px', borderRadius: '4px', border: '1px solid #CCC', outline: 'none' }}
                required
              />
              <button
                type="submit"
                style={{
                  backgroundColor: '#2C3E50',
                  color: '#FFF',
                  padding: '0 16px',
                  borderRadius: '4px',
                  fontSize: '13px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Plus size={16} />
                <span>Ajouter</span>
              </button>
            </form>

            {/* Cat List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {data.categories
                .sort((a, b) => a.order - b.order)
                .map((cat, index) => {
                  const platCount = data.menu.filter((item) => item.category === cat.id).length;
                  const isEditing = editingCatId === cat.id;

                  return (
                    <div
                      key={cat.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px',
                        borderRadius: '4px',
                        border: '1px solid #F1F1F1',
                        backgroundColor: '#FCFCFC',
                      }}
                    >
                      {/* Rename input or static name */}
                      {isEditing ? (
                        <div style={{ display: 'flex', gap: '8px', flexGrow: 1 }}>
                          <input
                            type="text"
                            value={editingCatName}
                            onChange={(e) => setEditingCatName(e.target.value)}
                            style={{ height: '32px', padding: '0 8px', borderRadius: '4px', border: '1px solid #CCC', fontSize: '13px', outline: 'none' }}
                          />
                          <button
                            onClick={() => handleRenameCategory(cat.id)}
                            style={{ color: '#25D366', display: 'flex', alignItems: 'center' }}
                          >
                            <Check size={16} />
                          </button>
                          <button
                            onClick={() => setEditingCatId(null)}
                            style={{ color: '#666', display: 'flex', alignItems: 'center' }}
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ) : (
                        <div>
                          <span style={{ fontSize: '14px', fontWeight: 600, color: '#1A1A1A' }}>{cat.name}</span>
                          <span style={{ display: 'block', fontSize: '11px', color: '#666', marginTop: '2px' }}>
                            {platCount} plat(s)
                          </span>
                        </div>
                      )}

                      {/* Cat actions */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {/* Reordering */}
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button
                            onClick={() => handleMoveCategory(index, 'up')}
                            disabled={index === 0}
                            style={{
                              color: '#666',
                              opacity: index === 0 ? 0.3 : 1.0,
                              padding: '4px',
                            }}
                          >
                            <ArrowUp size={14} />
                          </button>
                          <button
                            onClick={() => handleMoveCategory(index, 'down')}
                            disabled={index === data.categories.length - 1}
                            style={{
                              color: '#666',
                              opacity: index === data.categories.length - 1 ? 0.3 : 1.0,
                              padding: '4px',
                            }}
                          >
                            <ArrowDown size={14} />
                          </button>
                        </div>

                        {!isEditing && (
                          <button
                            onClick={() => {
                              setEditingCatId(cat.id);
                              setEditingCatName(cat.name);
                            }}
                            style={{ color: '#2C3E50' }}
                          >
                            <Pencil size={15} />
                          </button>
                        )}

                        <button onClick={() => handleDeleteCategory(cat.id)} style={{ color: '#A25B39' }}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* TAB 3: RESTAURANT SETTINGS */}
        {activeTab === 'settings' && (
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: '6px', border: '1px solid #E5E4E7', padding: '24px', maxWidth: '700px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 600, color: '#2C3E50', marginBottom: '24px' }}>
              Paramètres Généraux du Restaurant
            </h2>

            <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                  Nom officiel *
                </label>
                <input
                  type="text"
                  value={restName}
                  onChange={(e) => setRestName(e.target.value)}
                  style={{ width: '100%', height: '38px', padding: '0 10px', borderRadius: '4px', border: '1px solid #CCC', outline: 'none' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                  Slogan ou description courte
                </label>
                <input
                  type="text"
                  value={restTagline}
                  onChange={(e) => setRestTagline(e.target.value)}
                  style={{ width: '100%', height: '38px', padding: '0 10px', borderRadius: '4px', border: '1px solid #CCC', outline: 'none' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                  Numéro WhatsApp (avec code pays, ex : +22890000000) *
                </label>
                <input
                  type="text"
                  value={restWhatsapp}
                  onChange={(e) => setRestWhatsapp(e.target.value)}
                  style={{ width: '100%', height: '38px', padding: '0 10px', borderRadius: '4px', border: '1px solid #CCC', outline: 'none' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                  Adresse physique *
                </label>
                <textarea
                  value={restAddress}
                  onChange={(e) => setRestAddress(e.target.value)}
                  style={{ width: '100%', height: '60px', padding: '10px', borderRadius: '4px', border: '1px solid #CCC', outline: 'none', resize: 'none' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                  Horaires d'ouverture (Mettre en saut de ligne si besoin) *
                </label>
                <textarea
                  value={restHours}
                  onChange={(e) => setRestHours(e.target.value)}
                  style={{ width: '100%', height: '80px', padding: '10px', borderRadius: '4px', border: '1px solid #CCC', outline: 'none', resize: 'none' }}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                    Compte Instagram (Nom d'utilisateur uniquement)
                  </label>
                  <input
                    type="text"
                    value={restInstagram}
                    onChange={(e) => setRestInstagram(e.target.value)}
                    style={{ width: '100%', height: '38px', padding: '0 10px', borderRadius: '4px', border: '1px solid #CCC', outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                    Page Facebook (Lien complet)
                  </label>
                  <input
                    type="text"
                    value={restFacebook}
                    onChange={(e) => setRestFacebook(e.target.value)}
                    style={{ width: '100%', height: '38px', padding: '0 10px', borderRadius: '4px', border: '1px solid #CCC', outline: 'none' }}
                  />
                </div>
              </div>

              <button
                type="submit"
                style={{
                  height: '44px',
                  backgroundColor: '#2C3E50',
                  color: '#FFF',
                  borderRadius: '4px',
                  fontSize: '13px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  marginTop: '12px',
                }}
              >
                <Save size={16} />
                <span>Sauvegarder les paramètres</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: EXPORT / RESET CONFIG */}
        {activeTab === 'export' && (
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: '6px', border: '1px solid #E5E4E7', padding: '24px', maxWidth: '600px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 600, color: '#2C3E50', marginBottom: '16px' }}>
              Export / Import de Configuration
            </h2>

            <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.6, marginBottom: '24px' }}>
              Ce site stocke les données dans la mémoire locale de votre navigateur (localStorage).
              Pour que le menu s'affiche de la même manière sur tous les téléphones de vos clients,
              copiez le JSON de configuration ci-dessous et donnez-le à votre développeur pour
              qu'il l'intègre directement comme données par défaut dans le code source du site.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <button
                onClick={handleCopyJSON}
                style={{
                  height: '44px',
                  backgroundColor: '#2C3E50',
                  color: '#FFF',
                  borderRadius: '4px',
                  fontSize: '13px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
              >
                <Download size={16} />
                <span>Copier la config JSON</span>
              </button>

              <button
                onClick={handleResetDefault}
                style={{
                  height: '44px',
                  backgroundColor: '#FFF',
                  color: '#A25B39',
                  border: '1px solid #A25B39',
                  borderRadius: '4px',
                  fontSize: '13px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  transition: 'background-color 200ms ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(162, 91, 57, 0.05)')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#FFF')}
              >
                <RefreshCw size={16} />
                <span>Réinitialiser aux données par défaut</span>
              </button>
            </div>
          </div>
        )}

      </main>

      {/* CSS Switch toggle styling */}
      <style>{`
        .admin-switch {
          position: relative;
          display: inline-block;
          width: 40px;
          height: 20px;
        }

        .admin-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .admin-slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #ccc;
          transition: .4s;
          border-radius: 20px;
        }

        .admin-slider:before {
          position: absolute;
          content: "";
          height: 14px;
          width: 14px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: .4s;
          border-radius: 50%;
        }

        .admin-switch input:checked + .admin-slider {
          background-color: #25D366;
        }

        .admin-switch input:checked + .admin-slider:before {
          transform: translateX(20px);
        }
      `}</style>

    </div>
  );
};
