
import React from 'react';
import { PageView } from '../types';

interface HeaderProps {
  currentPage: PageView;
  setPage: (page: PageView) => void;
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setPage, cartCount }) => {
  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center px-6 sticky top-0 z-50 shadow-sm">
      <div 
        className="flex items-center gap-3 cursor-pointer group"
        onClick={() => setPage('home')}
      >
        <div className="w-10 h-10 rounded-xl bg-ocean-500 flex items-center justify-center text-white text-xl shadow-lg shadow-ocean-200 group-hover:rotate-12 transition-transform">
            <i className="fas fa-fish"></i>
        </div>
        <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight leading-none">LureCraft<span className="text-ocean-500">.ai</span></h1>
            <p className="text-xs text-slate-500 font-medium">Custom Bait Studio</p>
        </div>
      </div>

      <nav className="ml-auto flex items-center gap-1 md:gap-4">
        <button 
          onClick={() => setPage('editor')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors
            ${currentPage === 'editor' ? 'bg-ocean-50 text-ocean-600' : 'text-slate-600 hover:bg-slate-50'}`}
        >
            <i className="fas fa-pen-nib mr-2"></i>Editor
        </button>
        <button 
          onClick={() => setPage('gallery')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors
            ${currentPage === 'gallery' ? 'bg-ocean-50 text-ocean-600' : 'text-slate-600 hover:bg-slate-50'}`}
        >
            <i className="fas fa-box-open mr-2"></i>My Designs
        </button>
        <div className="w-px h-6 bg-slate-200 mx-2 hidden md:block"></div>
        <button 
          onClick={() => setPage('cart')}
          className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors
            ${currentPage === 'cart' || currentPage === 'checkout' 
                ? 'bg-slate-800 text-white' 
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
        >
            <i className="fas fa-shopping-cart"></i> 
            <span className="hidden md:inline">Cart</span>
            {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm ring-2 ring-white">
                    {cartCount}
                </span>
            )}
        </button>
      </nav>
    </header>
  );
};

export default Header;
