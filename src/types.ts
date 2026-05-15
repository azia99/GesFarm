export interface Animal {
  id: string;
  name: string;
  species: string;
  breed: string;
  birthDate: string;
  status: 'healthy' | 'sick' | 'quarantine' | 'sold';
  location: string;
  lastCheckup: string;
}

export interface Crop {
  id: string;
  name: string;
  field: string;
  area: number; // in hectares
  plantedDate: string;
  estimatedHarvest: string;
  status: 'planted' | 'growing' | 'ready' | 'harvested';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  category: 'livestock' | 'crops' | 'equipment' | 'general';
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category: 'feed' | 'seeds' | 'fertilizer' | 'tools';
  reorderPoint: number;
}
