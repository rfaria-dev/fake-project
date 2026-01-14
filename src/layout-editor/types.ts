export interface LayoutItem {
  id: string;
  type: 'rect' | 'circle';
  x: number;
  y: number;
  width?: number;
  height?: number;
  radius?: number;
  rotation: number;
  label: string;
}

export interface Worker {
  id: string;
  name: string;
  role: string;
  status: 'available' | 'busy' | 'offline';
  skills: string[];
  shift: string;
  sector: string;
  postoId: string;
  currentAssignment?: string;
  contact?: string;
  lastActivity?: string;
}
