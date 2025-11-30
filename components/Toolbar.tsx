
import React from 'react';
import { ToolType } from '../types';
import { TOOL_ICONS, INITIAL_COLORS } from '../constants';

interface ToolbarProps {
  activeTool: ToolType;
  setActiveTool: (tool: ToolType) => void;
  activeColor: string;
  setActiveColor: (color: string) => void;
  onClear: () => void;
  onUndo: () => void;
  canUndo: boolean;
}

const Toolbar: React.FC<ToolbarProps> = ({ 
  activeTool, 
  setActiveTool, 
  activeColor, 
  setActiveColor, 
  onClear,
  onUndo,
  canUndo
}) => {
  
  const tools = [
    { type: ToolType.SELECT, label: 'Select' },
    { type: ToolType.BRUSH, label: 'Paint' },
    { type: ToolType.SHAPE_BODY, label: 'Body' },
    { type: ToolType.SHAPE_TAIL, label: 'Tail' },
    { type: ToolType.SHAPE_FIN, label: 'Fin' },
    { type: ToolType.SHAPE_HOOK, label: 'Hook' },
  ];

  return (
    <div className="flex flex-col gap-6 p-4 bg-white border-r border-slate-200 w-20 items-center shadow-sm h-full shrink-0 overflow-y-auto">
      
      {/* Tools */}
      <div className="flex flex-col gap-2 w-full">
        <span className="text-xs font-bold text-slate-400 text-center uppercase tracking-wider mb-1">Bait Lab</span>
        {tools.map((tool) => (
          <button
            key={tool.type}
            onClick={() => setActiveTool(tool.type)}
            className={`w-full aspect-square rounded-xl flex flex-col items-center justify-center transition-all duration-200 gap-1
              ${activeTool === tool.type 
                ? 'bg-ocean-600 text-white shadow-md ring-2 ring-ocean-200' 
                : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-ocean-600'}`}
            title={tool.label}
          >
            <i className={`fas ${TOOL_ICONS[tool.type]} text-lg`}></i>
            <span className="text-[9px] font-medium leading-none">{tool.label}</span>
          </button>
        ))}
      </div>

      <div className="w-full h-px bg-slate-200"></div>

      {/* Colors */}
      <div className="flex flex-col gap-2 items-center w-full">
         <span className="text-xs font-bold text-slate-400 text-center uppercase tracking-wider mb-1">Color</span>
         <div className="flex flex-wrap justify-center gap-1">
           {INITIAL_COLORS.slice(0, 8).map(color => (
             <button
               key={color}
               onClick={() => setActiveColor(color)}
               className={`w-5 h-5 rounded-full border border-slate-300 transition-transform ${activeColor === color ? 'scale-125 ring-2 ring-offset-1 ring-slate-400' : 'hover:scale-110'}`}
               style={{ backgroundColor: color }}
             />
           ))}
           <input 
             type="color" 
             value={activeColor}
             onChange={(e) => setActiveColor(e.target.value)}
             className="w-full h-8 cursor-pointer rounded overflow-hidden border-0 p-0"
           />
         </div>
      </div>

      <div className="mt-auto flex flex-col gap-2 w-full">
        <button 
          onClick={onUndo}
          disabled={!canUndo}
          className={`w-full aspect-square rounded-xl flex items-center justify-center
            ${!canUndo ? 'text-slate-300 cursor-not-allowed' : 'text-slate-600 hover:bg-slate-100'}`}
          title="Undo"
        >
          <i className="fas fa-undo"></i>
        </button>
        <button 
          onClick={onClear}
          className="w-full aspect-square rounded-xl flex items-center justify-center text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors"
          title="Clear Canvas"
        >
          <i className="fas fa-trash"></i>
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
