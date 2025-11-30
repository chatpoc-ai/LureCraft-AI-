
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CanvasEditor from './components/CanvasEditor';
import Gallery from './components/Gallery';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import { PageView, Design, CanvasObject, CartItem, MaterialType } from './types';
import { generateMarketingCopy } from './services/geminiService';
import { EXAMPLE_DESIGNS } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [designs, setDesigns] = useState<Design[]>([]);
  const [currentDesign, setCurrentDesign] = useState<Design | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Load designs from local storage
  useEffect(() => {
    const saved = localStorage.getItem('lurecraft_designs');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setDesigns(Array.isArray(parsed) && parsed.length > 0 ? parsed : EXAMPLE_DESIGNS);
      } catch (e) {
        setDesigns(EXAMPLE_DESIGNS);
      }
    } else {
        setDesigns(EXAMPLE_DESIGNS);
    }
  }, []);

  // Save designs
  useEffect(() => {
    if (designs.length > 0) {
        localStorage.setItem('lurecraft_designs', JSON.stringify(designs));
    }
  }, [designs]);

  // Load Cart from Local Storage
  useEffect(() => {
      const savedCart = localStorage.getItem('lurecraft_cart');
      if (savedCart) {
          try {
              setCart(JSON.parse(savedCart));
          } catch(e) {}
      }
  }, []);

  // Save Cart
  useEffect(() => {
      localStorage.setItem('lurecraft_cart', JSON.stringify(cart));
  }, [cart]);

  // Pricing Logic
  const calculatePrice = (design: Design, material: MaterialType): number => {
      // Base price $5.00 + $1.00 per component
      const complexityPrice = 5 + (design.objects.length * 1.00);
      let multiplier = 1;
      if (material === 'Hard Plastic') multiplier = 1.5;
      if (material === 'Wood') multiplier = 2.5;
      return parseFloat((complexityPrice * multiplier).toFixed(2));
  };

  const handleSaveDesign = async (thumbnail: string, objects: CanvasObject[]) => {
    const designName = `Custom Lure #${designs.length + 1}`;
    
    const newDesign: Design = {
      id: currentDesign?.id || Date.now().toString(),
      name: currentDesign?.name || designName,
      objects: objects,
      thumbnail: thumbnail,
      createdAt: currentDesign?.createdAt || Date.now(),
      description: "Generating AI description..."
    };

    if (currentDesign) {
      setDesigns(prev => prev.map(d => d.id === currentDesign.id ? newDesign : d));
    } else {
      setDesigns(prev => [newDesign, ...prev]);
    }
    
    setCurrentPage('gallery');
    setCurrentDesign(null);

    generateMarketingCopy(newDesign.name, objects.length).then(desc => {
      setDesigns(prev => prev.map(d => d.id === newDesign.id ? { ...d, description: desc } : d));
    });
  };

  const handleDeleteDesign = (id: string) => {
    if (window.confirm("Are you sure you want to delete this lure?")) {
        setDesigns(prev => prev.filter(d => d.id !== id));
    }
  };

  const handleLoadDesign = (design: Design) => {
    setCurrentDesign(design);
    setCurrentPage('editor');
  };

  // Cart Handlers
  const handleAddToCart = (design: Design) => {
      const existingItem = cart.find(item => item.design.id === design.id && item.material === 'Soft Plastic');
      
      if (existingItem) {
          setCart(prev => prev.map(item => item.id === existingItem.id ? { ...item, quantity: item.quantity + 1 } : item));
      } else {
          const newItem: CartItem = {
              id: Date.now().toString(),
              design: design,
              quantity: 1,
              material: 'Soft Plastic',
              unitPrice: calculatePrice(design, 'Soft Plastic')
          };
          setCart(prev => [...prev, newItem]);
      }
      // Optional: Show toast
      alert("Added to cart!");
  };

  const handleUpdateCartQuantity = (id: string, qty: number) => {
      if (qty < 1) return;
      setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: qty } : item));
  };

  const handleUpdateCartMaterial = (id: string, material: MaterialType) => {
      setCart(prev => prev.map(item => {
          if (item.id === id) {
              return { 
                  ...item, 
                  material: material, 
                  unitPrice: calculatePrice(item.design, material) 
              };
          }
          return item;
      }));
  };

  const handleRemoveFromCart = (id: string) => {
      setCart(prev => prev.filter(item => item.id !== id));
  };

  const handlePlaceOrder = (details: { name: string; email: string; address: string }) => {
      // Mock Order Placement
      console.log("Order Placed:", { items: cart, customer: details, total: cart.reduce((s, i) => s + (i.unitPrice * i.quantity), 0) });
      setCart([]);
      setCurrentPage('success');
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'editor':
        return (
          <CanvasEditor 
            onSave={handleSaveDesign} 
            initialObjects={currentDesign?.objects}
          />
        );
      case 'gallery':
        return (
          <Gallery 
            designs={designs} 
            onLoadDesign={handleLoadDesign}
            onDeleteDesign={handleDeleteDesign}
            onAddToCart={handleAddToCart}
          />
        );
      case 'cart':
        return (
            <Cart 
                items={cart}
                onUpdateQuantity={handleUpdateCartQuantity}
                onUpdateMaterial={handleUpdateCartMaterial}
                onRemoveItem={handleRemoveFromCart}
                onCheckout={() => setCurrentPage('checkout')}
                setPage={setCurrentPage}
            />
        );
      case 'checkout':
          const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
          const total = subtotal + (cart.length > 0 ? 9.99 : 0);
          return (
              <Checkout 
                  total={total}
                  onPlaceOrder={handlePlaceOrder}
                  setPage={setCurrentPage}
              />
          );
      case 'success':
          return (
              <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6">
                  <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center text-4xl mb-6 animate-bounce">
                      <i className="fas fa-check"></i>
                  </div>
                  <h1 className="text-4xl font-bold text-slate-800 mb-4">Order Confirmed!</h1>
                  <p className="text-slate-600 mb-8 max-w-md">
                      Thank you for your order. We're crafting your custom baits and will send a tracking number to your email shortly.
                  </p>
                  <button 
                      onClick={() => setCurrentPage('home')}
                      className="px-8 py-3 bg-ocean-600 text-white rounded-xl font-bold hover:bg-ocean-700 transition-colors"
                  >
                      Back to Home
                  </button>
              </div>
          );
      case 'home':
      default:
        return (
          <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-slate-50 text-center p-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
            <div className="max-w-3xl">
              <span className="inline-block px-4 py-2 rounded-full bg-ocean-100 text-ocean-700 text-sm font-bold mb-6 animate-bounce">
                New: AI-Powered Color Suggestions! 🤖
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
                Design the Perfect <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-500 to-algae-500">Fishing Bait</span>
              </h1>
              <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                Create custom lures, visualize them instantly, and get AI-powered insights for your next big catch.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => { setCurrentDesign(null); setCurrentPage('editor'); }}
                  className="px-8 py-4 bg-ocean-600 hover:bg-ocean-700 text-white rounded-xl font-bold text-lg shadow-xl shadow-ocean-200 transition-all transform hover:-translate-y-1"
                >
                  Start Designing
                </button>
                <button 
                   onClick={() => setCurrentPage('gallery')}
                   className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-bold text-lg shadow-sm transition-colors"
                >
                  View Gallery
                </button>
              </div>
            </div>
            
            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
                <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <div className="w-12 h-12 bg-ocean-50 rounded-xl flex items-center justify-center text-ocean-600 text-xl mb-4">
                        <i className="fas fa-pencil-alt"></i>
                    </div>
                    <h3 className="font-bold text-lg mb-2">Custom Canvas</h3>
                    <p className="text-slate-500 text-sm">Draw specific shapes or use drag-and-drop templates to build your ideal lure.</p>
                </div>
                <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 text-xl mb-4">
                        <i className="fas fa-magic"></i>
                    </div>
                    <h3 className="font-bold text-lg mb-2">AI Assistant</h3>
                    <p className="text-slate-500 text-sm">Not sure what color works for murky water? Ask our Gemini AI consultant.</p>
                </div>
                <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600 text-xl mb-4">
                        <i className="fas fa-truck"></i>
                    </div>
                    <h3 className="font-bold text-lg mb-2">Order & Ship</h3>
                    <p className="text-slate-500 text-sm">Turn your digital design into a physical product delivered to your door (Mock).</p>
                </div>
            </div>

          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Header currentPage={currentPage} setPage={setCurrentPage} cartCount={cart.reduce((a, b) => a + b.quantity, 0)} />
      <main>
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
