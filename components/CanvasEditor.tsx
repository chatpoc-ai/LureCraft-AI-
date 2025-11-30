
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { ToolType, CanvasObject, Point } from '../types';
import { CANVAS_WIDTH, CANVAS_HEIGHT, MOCK_TEMPLATES, BAIT_SHAPES } from '../constants';
import Toolbar from './Toolbar';
import GeminiConsultant from './GeminiConsultant';

interface CanvasEditorProps {
  onSave: (thumbnail: string, objects: CanvasObject[]) => void;
  initialObjects?: CanvasObject[];
}

const CanvasEditor: React.FC<CanvasEditorProps> = ({ onSave, initialObjects }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [objects, setObjects] = useState<CanvasObject[]>(initialObjects || []);
  const [history, setHistory] = useState<CanvasObject[][]>([]);
  
  const [activeTool, setActiveTool] = useState<ToolType>(ToolType.BRUSH);
  const [activeColor, setActiveColor] = useState<string>('#ef4444');
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPoints, setCurrentPoints] = useState<Point[]>([]);
  const [draggedObjectId, setDraggedObjectId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<Point>({ x: 0, y: 0 });

  // History management
  const pushToHistory = useCallback(() => {
    setHistory(prev => [...prev.slice(-10), objects]);
  }, [objects]);

  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setObjects(previous);
    setHistory(prev => prev.slice(0, -1));
  };

  // Canvas Rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Render all objects
    [...objects].forEach(obj => {
      ctx.fillStyle = obj.fill;
      ctx.strokeStyle = obj.fill === '#ffffff' ? '#e2e8f0' : obj.fill; // Add subtle border for white objects
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.save();
      
      if (obj.subtype === 'rect' && obj.width && obj.height) {
        ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
        ctx.strokeRect(obj.x, obj.y, obj.width, obj.height);

      } else if (obj.subtype === 'circle' && obj.radius) {
        ctx.beginPath();
        ctx.arc(obj.x, obj.y, obj.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

      } else if (obj.points && obj.points.length > 0) {
        // Handle Polygon Shapes (Relative points) and Paths (Absolute points)
        
        ctx.beginPath();
        
        if (obj.type === 'shape') {
            // For shapes, points are relative to (0,0) so we translate to obj.x, obj.y
            ctx.translate(obj.x, obj.y);
            // ctx.rotate(obj.rotation); // Future rotation support
            ctx.scale(obj.scale, obj.scale);
            
            ctx.moveTo(obj.points[0].x, obj.points[0].y);
            for (let i = 1; i < obj.points.length; i++) {
                ctx.lineTo(obj.points[i].x, obj.points[i].y);
            }
            ctx.closePath();
            ctx.fill();
            // Stroke for definition
            ctx.strokeStyle = 'rgba(0,0,0,0.1)';
            ctx.stroke();

        } else {
            // Freehand Path (absolute coordinates)
            ctx.moveTo(obj.points[0].x, obj.points[0].y);
            for (let i = 1; i < obj.points.length; i++) {
                ctx.lineTo(obj.points[i].x, obj.points[i].y);
            }
            ctx.stroke();
        }
      }
      ctx.restore();
    });

    // Render current drawing path if any
    if (isDrawing && activeTool === ToolType.BRUSH && currentPoints.length > 0) {
      ctx.strokeStyle = activeColor;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(currentPoints[0].x, currentPoints[0].y);
      for (let i = 1; i < currentPoints.length; i++) {
        ctx.lineTo(currentPoints[i].x, currentPoints[i].y);
      }
      ctx.stroke();
    }

  }, [objects, isDrawing, currentPoints, activeTool, activeColor]);

  // Event Handlers
  const getMousePos = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width; 
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const pos = getMousePos(e);

    if (activeTool === ToolType.SELECT) {
      // Hit detection (reverse iterate to find top-most)
      for (let i = objects.length - 1; i >= 0; i--) {
        const obj = objects[i];
        let hit = false;
        
        // Simple bounding box approximation for hit detection
        const hitRadius = 30 * obj.scale; // Approximate hit area for shapes

        if (obj.subtype === 'rect') {
             hit = pos.x >= obj.x && pos.x <= obj.x + (obj.width||0) && pos.y >= obj.y && pos.y <= obj.y + (obj.height||0);
        } else if (obj.subtype === 'circle') {
             const dx = pos.x - obj.x;
             const dy = pos.y - obj.y;
             hit = (dx * dx + dy * dy) <= ((obj.radius||0) * (obj.radius||0));
        } else if (obj.type === 'shape') {
             // Basic circular hit test for shapes
             const dx = pos.x - obj.x;
             const dy = pos.y - obj.y;
             hit = (dx * dx + dy * dy) <= (hitRadius * hitRadius);
        }

        if (hit) {
          setDraggedObjectId(obj.id);
          setDragOffset({ x: pos.x - obj.x, y: pos.y - obj.y });
          pushToHistory(); // Save state before drag starts
          return;
        }
      }
    } else if (activeTool === ToolType.BRUSH) {
      setIsDrawing(true);
      setCurrentPoints([pos]);
    } else {
      // Create new Shape
      pushToHistory();
      const newId = Date.now().toString();
      let points: Point[] = [];
      let scale = 1.5;

      switch(activeTool) {
          case ToolType.SHAPE_BODY: points = BAIT_SHAPES.BODY; scale = 2; break;
          case ToolType.SHAPE_TAIL: points = BAIT_SHAPES.TAIL; break;
          case ToolType.SHAPE_FIN: points = BAIT_SHAPES.FIN; scale = 1.2; break;
          case ToolType.SHAPE_HOOK: points = BAIT_SHAPES.HOOK; scale = 1.5; break;
      }

      if (points.length > 0) {
          const newObj: CanvasObject = { 
              id: newId, 
              type: 'shape', 
              subtype: 'polygon',
              x: pos.x, 
              y: pos.y, 
              points: points, 
              fill: activeColor, 
              rotation: 0, 
              scale: scale 
          };
          setObjects(prev => [...prev, newObj]);
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const pos = getMousePos(e);

    if (activeTool === ToolType.BRUSH && isDrawing) {
      setCurrentPoints(prev => [...prev, pos]);
    } else if (activeTool === ToolType.SELECT && draggedObjectId) {
      setObjects(prev => prev.map(obj => {
        if (obj.id === draggedObjectId) {
          return { ...obj, x: pos.x - dragOffset.x, y: pos.y - dragOffset.y };
        }
        return obj;
      }));
    }
  };

  const handleMouseUp = () => {
    if (activeTool === ToolType.BRUSH && isDrawing) {
      pushToHistory();
      const newId = Date.now().toString();
      const newPath: CanvasObject = {
        id: newId,
        type: 'path',
        x: 0, y: 0, // Path points are absolute
        points: currentPoints,
        fill: activeColor,
        rotation: 0, scale: 1
      };
      setObjects(prev => [...prev, newPath]);
      setIsDrawing(false);
      setCurrentPoints([]);
    }
    setDraggedObjectId(null);
  };

  const handleApplyPalette = (colors: string[]) => {
    setActiveColor(colors[0]); 
  };

  const loadTemplate = (templateName: string) => {
    const t = MOCK_TEMPLATES.find(t => t.name === templateName);
    if (t) {
      pushToHistory();
      // Deep copy to give new IDs
      const newObjs = t.objects.map((o, idx) => ({...o, id: Date.now() + '_' + idx})) as CanvasObject[];
      setObjects(newObjs);
    }
  }

  const handleSaveClick = () => {
    if (canvasRef.current) {
        const dataUrl = canvasRef.current.toDataURL('image/png');
        onSave(dataUrl, objects);
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-80px)] bg-slate-100 overflow-hidden">
      {/* Tools */}
      <Toolbar 
        activeTool={activeTool} 
        setActiveTool={setActiveTool}
        activeColor={activeColor}
        setActiveColor={setActiveColor}
        onClear={() => { pushToHistory(); setObjects([]); }}
        onUndo={handleUndo}
        canUndo={history.length > 0}
      />

      {/* Main Area */}
      <div className="flex-1 relative flex items-center justify-center p-4 md:p-8 overflow-auto bg-slate-200">
        <div className="relative shadow-2xl bg-white rounded-sm overflow-hidden border border-slate-300">
            <canvas
                ref={canvasRef}
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
                className="cursor-crosshair touch-none max-w-full max-h-[70vh] w-auto h-auto block"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
            />
             <div className="absolute bottom-2 right-2 text-xs text-slate-300 select-none pointer-events-none">
                {CANVAS_WIDTH}x{CANVAS_HEIGHT}
            </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-full md:w-80 bg-white border-l border-slate-200 p-6 flex flex-col gap-6 overflow-y-auto shrink-0 z-10">
        
        <div>
            <h3 className="font-bold text-slate-800 mb-3 text-lg">Quick Templates</h3>
            <div className="grid grid-cols-2 gap-2">
                {MOCK_TEMPLATES.map(t => (
                    <button 
                        key={t.name}
                        onClick={() => loadTemplate(t.name)}
                        className="p-3 rounded-lg border border-slate-200 hover:border-ocean-500 hover:bg-ocean-50 text-sm text-slate-600 transition-all text-center"
                    >
                        {t.name}
                    </button>
                ))}
            </div>
        </div>

        <GeminiConsultant onApplyPalette={handleApplyPalette} />

        <div className="mt-auto pt-4 border-t border-slate-100">
            <button 
                onClick={handleSaveClick}
                className="w-full py-3 bg-ocean-600 hover:bg-ocean-700 text-white rounded-xl font-bold shadow-lg shadow-ocean-200 transition-all transform active:scale-95 flex items-center justify-center gap-2"
            >
                <i className="fas fa-save"></i>
                Save Design
            </button>
        </div>
      </div>
    </div>
  );
};

export default CanvasEditor;
