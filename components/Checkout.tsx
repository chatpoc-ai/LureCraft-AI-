
import React, { useState } from 'react';
import { PageView } from '../types';

interface CheckoutProps {
  total: number;
  onPlaceOrder: (details: { name: string; email: string; address: string }) => void;
  setPage: (page: PageView) => void;
}

const Checkout: React.FC<CheckoutProps> = ({ total, onPlaceOrder, setPage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: ''
  });
  const [loading, setLoading] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePayment = async (provider: string) => {
    // Basic validation
    if (!formData.name || !formData.email || !formData.address) {
        alert("Please fill in your shipping details first.");
        return;
    }

    setLoading(provider);
    // Simulate external API popup/interaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onPlaceOrder({ 
        name: formData.name, 
        email: formData.email, 
        address: formData.address 
    });
  };

  return (
    <div className="max-w-3xl mx-auto p-6 md:p-12">
      <button onClick={() => setPage('cart')} className="mb-6 text-slate-500 hover:text-ocean-600 flex items-center gap-2">
        <i className="fas fa-arrow-left"></i> Back to Cart
      </button>

      <h1 className="text-3xl font-bold text-slate-800 mb-8 font-serif">Checkout</h1>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 space-y-6">
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
                    <i className="fas fa-map-marker-alt text-ocean-500"></i> Shipping Address
                </h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Full Name</label>
                        <input required name="name" value={formData.name} onChange={handleChange} type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-ocean-200 focus:border-ocean-500 outline-none" placeholder="John Angler" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email</label>
                        <input required name="email" value={formData.email} onChange={handleChange} type="email" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-ocean-200 focus:border-ocean-500 outline-none" placeholder="john@example.com" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Address</label>
                        <input required name="address" value={formData.address} onChange={handleChange} type="text" placeholder="123 River Rd" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-ocean-200 focus:border-ocean-500 outline-none" />
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 opacity-75">
                <div className="flex items-center gap-3 text-slate-500">
                    <i className="fas fa-shield-alt text-xl"></i>
                    <p className="text-xs">
                        Payments are securely processed by our partners. No credit card information is stored on our servers.
                    </p>
                </div>
            </div>

        </div>

        <div className="w-full md:w-80 shrink-0">
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
                <div className="flex justify-between mb-6 font-bold text-lg text-slate-900">
                    <span>Total Due</span>
                    <span>${total.toFixed(2)}</span>
                </div>
                
                <div className="space-y-3">
                    <button 
                        onClick={() => handlePayment('Apple Pay')}
                        disabled={!!loading}
                        className="w-full py-3 bg-black text-white rounded-lg font-bold hover:bg-gray-900 transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                        {loading === 'Apple Pay' ? <i className="fas fa-spinner fa-spin"></i> : (
                            <>
                                <i className="fab fa-apple text-xl"></i> Pay
                            </>
                        )}
                    </button>

                    <button 
                        onClick={() => handlePayment('Google Pay')}
                        disabled={!!loading}
                        className="w-full py-3 bg-white text-slate-800 border border-slate-300 rounded-lg font-bold hover:bg-slate-50 transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                        {loading === 'Google Pay' ? <i className="fas fa-spinner fa-spin"></i> : (
                            <>
                                <i className="fab fa-google text-xl text-blue-500"></i> Pay
                            </>
                        )}
                    </button>

                    <button 
                        onClick={() => handlePayment('Shop Pay')}
                        disabled={!!loading}
                        className="w-full py-3 bg-[#5a31f4] text-white rounded-lg font-bold hover:bg-[#4c2bd0] transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                        {loading === 'Shop Pay' ? <i className="fas fa-spinner fa-spin"></i> : (
                            <span>SHOP <span className="font-light">Pay</span></span>
                        )}
                    </button>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-100">
                     <p className="text-center text-xs text-slate-400 mb-2">Or pay with card via</p>
                     <div className="flex justify-center gap-2 text-slate-300 text-2xl">
                         <i className="fab fa-cc-visa hover:text-blue-600 transition-colors cursor-pointer"></i>
                         <i className="fab fa-cc-mastercard hover:text-red-600 transition-colors cursor-pointer"></i>
                         <i className="fab fa-cc-amex hover:text-blue-400 transition-colors cursor-pointer"></i>
                     </div>
                </div>
             </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
