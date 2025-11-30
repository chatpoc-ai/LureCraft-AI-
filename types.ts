
export enum ToolType {
  SELECT = 'select',
  BRUSH = 'brush',
  SHAPE_BODY = 'shape_body',
  SHAPE_TAIL = 'shape_tail',
  SHAPE_FIN = 'shape_fin',
  SHAPE_HOOK = 'shape_hook'
}

export interface Point {
  x: number;
  y: number;
}

export interface CanvasObject {
  id: string;
  type: 'path' | 'shape'; // 'shape' uses predefined points, 'path' is freehand
  subtype?: 'rect' | 'circle' | 'polygon'; // Keep rect/circle for legacy compatibility if needed, but primarily use polygon for new shapes
  x: number;
  y: number;
  width?: number;
  height?: number;
  radius?: number;
  fill: string;
  points?: Point[]; // Used for both freehand paths and polygon shapes
  rotation: number;
  scale: number;
}

export interface Design {
  id: string;
  name: string;
  objects: CanvasObject[];
  thumbnail?: string;
  createdAt: number;
  description?: string;
}

export interface ColorPalette {
  name: string;
  colors: string[];
  description: string;
}

export type PageView = 'home' | 'editor' | 'gallery' | 'cart' | 'checkout' | 'success';

export type MaterialType = 'Soft Plastic' | 'Hard Plastic' | 'Wood';

export interface CartItem {
  id: string; // Unique ID for the cart entry
  design: Design;
  quantity: number;
  material: MaterialType;
  unitPrice: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  customer: {
    name: string;
    email: string;
    address: string;
  };
  createdAt: number;
}
