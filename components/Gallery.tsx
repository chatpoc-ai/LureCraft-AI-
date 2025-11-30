
import React from 'react';
import { Design } from '../types';

interface GalleryProps {
  designs: Design[];
  onLoadDesign: (design: Design) => void;
  onDeleteDesign: (id: string) => void;
  onAddToCart: (design: Design) => void;
}

const Gallery: React.FC<GalleryProps> = ({ designs, onLoadDesign, onDeleteDesign, onAddToCart }) => {
  if (designs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-slate-400">
        <i className="fas fa-fish text-6xl mb-4 opacity-20"></i>
        <p>No saved designs yet.</p>
        <p className="text-sm">Go to the Editor to create your first lure!</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-800 mb-8 font-serif">My Tackle Box</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {designs.map(design => (
          <div key={design.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden">
            <div className="relative aspect-video bg-slate-50 border-b border-slate-100 p-4 flex items-center justify-center">
               {design.thumbnail ? (
                   <img src={design.thumbnail} alt={design.name} className="max-w-full max-h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform" />
               ) : (
                   <div className="text-slate-300 text-4xl"><i className="fas fa-image"></i></div>
               )}
               <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <button 
                    onClick={(e) => { e.stopPropagation(); onDeleteDesign(design.id); }}
                    className="w-8 h-8 rounded-full bg-white/90 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center shadow-sm transition-colors"
                 >
                    <i className="fas fa-trash-alt text-xs"></i>
                 </button>
               </div>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                 <h3 className="font-bold text-lg text-slate-800 truncate pr-2">{design.name}</h3>
                 <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">{new Date(design.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-sm text-slate-500 line-clamp-2 mb-4 h-10">
                {design.description || "Custom fishing lure design."}
              </p>
              <div className="flex gap-2">
                 <button 
                    onClick={() => onLoadDesign(design)}
                    className="flex-1 py-2 rounded-lg border border-ocean-200 text-ocean-600 font-medium text-sm hover:bg-ocean-50 transition-colors"
                 >
                    Edit
                 </button>
                 <button 
                    onClick={() => onAddToCart(design)}
                    className="flex-1 py-2 rounded-lg bg-ocean-600 text-white font-medium text-sm hover:bg-ocean-700 shadow-ocean-200 shadow-sm transition-colors"
                 >
                    Order
                 </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
