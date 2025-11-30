
import { ToolType, Design, CanvasObject } from './types';

export const CANVAS_WIDTH = 800;
export const CANVAS_HEIGHT = 600;

export const INITIAL_COLORS = [
  '#ef4444', // Red
  '#f97316', // Orange
  '#eab308', // Yellow
  '#84cc16', // Lime
  '#22c55e', // Green
  '#06b6d4', // Cyan
  '#3b82f6', // Blue
  '#a855f7', // Purple
  '#ec4899', // Pink
  '#1f2937', // Black
  '#ffffff', // White
  '#94a3b8', // Slate (Metal)
];

export const TOOL_ICONS: Record<ToolType, string> = {
  [ToolType.SELECT]: 'fa-mouse-pointer',
  [ToolType.BRUSH]: 'fa-paint-brush',
  [ToolType.SHAPE_BODY]: 'fa-fish',
  [ToolType.SHAPE_TAIL]: 'fa-code-branch', // Abstract rep for tail
  [ToolType.SHAPE_FIN]: 'fa-play', // Rotated triangle-ish
  [ToolType.SHAPE_HOOK]: 'fa-anchor',
};

// Points are relative to center (0,0)
export const BAIT_SHAPES = {
  BODY: [
    {x: -60, y: 0}, {x: -40, y: -25}, {x: 0, y: -35}, {x: 40, y: -25}, 
    {x: 60, y: 0}, {x: 40, y: 25}, {x: 0, y: 35}, {x: -40, y: 25}
  ],
  TAIL: [
    {x: 0, y: 0}, {x: 30, y: -20}, {x: 20, y: 0}, {x: 30, y: 20}
  ],
  FIN: [
    {x: -20, y: 20}, {x: 0, y: -20}, {x: 20, y: 20}
  ],
  HOOK: [
    // Simplified J shape polygon for rendering (thick line style)
    {x: -10, y: -20}, {x: -10, y: 10}, {x: 0, y: 20}, {x: 15, y: 10}, {x: 10, y: 5}, {x: 0, y: 15}, {x: -5, y: 10}, {x: -5, y: -20}
  ]
};

const createShape = (type: 'polygon', points: {x:number, y:number}[], x: number, y: number, fill: string, scale: number = 1, rotation: number = 0): CanvasObject => ({
  id: Math.random().toString(36).substr(2, 9),
  type: 'shape',
  subtype: 'polygon',
  x, y,
  points,
  fill,
  scale,
  rotation
});

export const MOCK_TEMPLATES = [
  {
    name: "Classic Shad",
    objects: [
      createShape('polygon', BAIT_SHAPES.BODY, 400, 300, '#3b82f6', 2),
      createShape('polygon', BAIT_SHAPES.TAIL, 530, 300, '#ef4444', 1.5),
      createShape('polygon', BAIT_SHAPES.FIN, 400, 250, '#ef4444', 1),
      createShape('polygon', BAIT_SHAPES.HOOK, 420, 350, '#94a3b8', 1.5)
    ]
  },
  {
    name: "Minnow",
    objects: [
      createShape('polygon', BAIT_SHAPES.BODY, 400, 300, '#10b981', 2.5, 0), // Elongated via scale logic if we had independent xy scale, but uniform for now
      createShape('polygon', BAIT_SHAPES.TAIL, 560, 300, '#065f46', 1),
      createShape('polygon', BAIT_SHAPES.FIN, 420, 260, '#065f46', 0.8),
       // Eye
      { id: 'eye', type: 'shape', subtype: 'circle', x: 320, y: 290, radius: 8, fill: '#ffffff', rotation: 0, scale: 1 } as CanvasObject,
      { id: 'pupil', type: 'shape', subtype: 'circle', x: 320, y: 290, radius: 4, fill: '#000000', rotation: 0, scale: 1 } as CanvasObject
    ]
  }
];

export const EXAMPLE_DESIGNS: Design[] = [
  {
    id: 'ex_1',
    name: 'Neon Bass Buster',
    createdAt: Date.now() - 10000000,
    description: "High visibility pattern perfect for murky waters and aggressive bass strikes.",
    thumbnail: "https://placehold.co/600x400/10b981/ffffff?text=Neon+Bass+Buster",
    objects: [
        createShape('polygon', BAIT_SHAPES.BODY, 400, 300, '#22c55e', 2),
        createShape('polygon', BAIT_SHAPES.TAIL, 540, 300, '#a855f7', 1.5),
        createShape('polygon', BAIT_SHAPES.FIN, 400, 240, '#a855f7', 1.2),
        createShape('polygon', BAIT_SHAPES.HOOK, 450, 360, '#1f2937', 1.5)
    ]
  },
  {
    id: 'ex_2',
    name: 'Deep Blue Diver',
    createdAt: Date.now() - 5000000,
    description: "Segmented swimbait design mimicking a wounded baitfish in deep clear lakes.",
    thumbnail: "https://placehold.co/600x400/3b82f6/ffffff?text=Deep+Blue+Diver",
    objects: [
        createShape('polygon', BAIT_SHAPES.BODY, 350, 300, '#0369a1', 1.5),
        createShape('polygon', BAIT_SHAPES.BODY, 450, 300, '#0ea5e9', 1.2),
        createShape('polygon', BAIT_SHAPES.TAIL, 530, 300, '#38bdf8', 1),
        createShape('polygon', BAIT_SHAPES.FIN, 350, 260, '#0369a1', 0.8),
    ]
  }
];
