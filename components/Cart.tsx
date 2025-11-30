
import React from 'react';
import { CartItem, MaterialType, PageView } from '../types';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onUpdateMaterial: (id: string, material: MaterialType) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
  setPage: (page: PageView) => void;
}

const MATERIALS: MaterialType[] = ['Soft Plastic', 'Hard Plastic', 'Wood'];

const Cart: React.FC<CartProps> = ({ items, onUpdateQuantity, onUpdateMaterial, onRemoveItem, onCheckout, setPage }) => {
  const subtotal = items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  const shipping = items.length > 0 ? 9.99 : 0;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-slate-500">
        <i className="fas fa-shopping-basket text-6xl mb-4 opacity-20"></i>
        <h2 className="text-2xl font-bold text-slate-700 mb-2">Your tackle box is empty</h2>
        <p className="mb-6">Add some custom designs to get started.</p>
        <button 
          onClick={() => setPage('gallery')}
          className="px-6 py-3 bg-ocean-600 text-white rounded-xl font-medium hover:bg-ocean-700 transition-colors"
        >
          Browse My Designs
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-12">
      <h1 className="text-3xl font-bold text-slate-800 mb-8 font-serif">Shopping Cart ({items.length})</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 flex flex-col gap-4">
          {items.map(item => (
            <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row gap-4 items-center">
              <div className="w-24 h-24 bg-slate-50 rounded-lg shrink-0 flex items-center justify-center border border-slate-100">
                 {item.design.thumbnail ? (
                   <img src={item.design.thumbnail} alt={item.design.name} className="max-w-full max-h-full object-contain" />
                 ) : (
                   <i className="fas fa-fish text-2xl text-slate-300"></i>
                 )}
              </div>
              
              <div className="flex-1 w-full text-center sm:text-left">
                <h3 className="font-bold text-lg text-slate-800">{item.design.name}</h3>
                <p className="text-xs text-slate-500 mb-3 line-clamp-1">{item.design.description}</p>
                
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
                  <div className="flex flex-col items-start gap-1">
                     <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Material</label>
                     <select 
                        value={item.material}
                        onChange={(e) => onUpdateMaterial(item.id, e.target.value as MaterialType)}
                        className="text-sm border border-slate-300 rounded px-2 py-1 bg-slate-50 focus:outline-none focus:border-ocean-400"
                     >
                        {MATERIALS.map(m => <option key={m} value={m}>{m}</option>)}
                     </select>
                  </div>

                  <div className="flex flex-col items-start gap-1">
                     <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Qty</label>
                     <input 
                        type="number" 
                        min="1" 
                        max="100"
                        value={item.quantity}
                        onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value) || 1)}
                        className="w-16 text-sm border border-slate-300 rounded px-2 py-1 bg-slate-50 focus:outline-none focus:border-ocean-400"
                     />
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2 w-full sm:w-auto">
                 <span className="font-bold text-lg text-slate-800">${(item.unitPrice * item.quantity).toFixed(2)}</span>
                 <span className="text-xs text-slate-400">${item.unitPrice.toFixed(2)} / each</span>
                 <button 
                    onClick={() => onRemoveItem(item.id)}
                    className="text-red-400 hover:text-red-600 text-xs font-medium underline mt-2"
                 >
                    Remove
                 </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="w-full lg:w-80 shrink-0">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
              <h3 className="font-bold text-lg text-slate-800 mb-4">Order Summary</h3>
              
              <div className="flex justify-between mb-2 text-sm text-slate-600">
                 <span>Subtotal</span>
                 <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-4 text-sm text-slate-600">
                 <span>Shipping</span>
                 <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="w-full h-px bg-slate-100 mb-4"></div>
              <div className="flex justify-between mb-6 font-bold text-lg text-slate-900">
                 <span>Total</span>
                 <span>${total.toFixed(2)}</span>
              </div>

              <button 
                onClick={onCheckout}
                className="w-full py-3 bg-ocean-600 hover:bg-ocean-700 text-white rounded-xl font-bold shadow-lg shadow-ocean-200 transition-all active:scale-95"
              >
                Checkout <i className="fas fa-arrow-right ml-2"></i>
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
