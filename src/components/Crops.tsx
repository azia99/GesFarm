import { Plus, Search, Sprout, Map, Activity, CheckCircle2 } from 'lucide-react';
import { Card, Button, Input, Badge } from './UI';
import { Crop } from '../types';

export default function Crops() {
  const crops: Crop[] = [
    { id: '1', name: 'Blé d\'hiver', field: 'Parcelle Nord', area: 12.5, plantedDate: '2023-10-15', estimatedHarvest: '2024-07-20', status: 'growing' },
    { id: '2', name: 'Maïs', field: 'Vallée Sud', area: 8.2, plantedDate: '2024-04-10', estimatedHarvest: '2024-09-15', status: 'growing' },
    { id: '3', name: 'Colza', field: 'Plateau Est', area: 15.0, plantedDate: '2023-09-05', estimatedHarvest: '2024-06-25', status: 'ready' },
    { id: '4', name: 'Tournesol', field: 'Jardinage', area: 3.5, plantedDate: '2024-04-25', estimatedHarvest: '2024-08-30', status: 'planted' },
  ];

  const getStatusVariant = (status: Crop['status']) => {
    switch (status) {
      case 'planted': return 'info';
      case 'growing': return 'warning';
      case 'ready': return 'success';
      case 'harvested': return 'neutral';
      default: return 'neutral';
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="flex gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-neutral-200">
            <Input placeholder="Rechercher une culture ou une parcelle..." icon={Search} className="flex-1" />
            <Button><Plus size={18} /> Nouvelle parcelle</Button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {crops.map((crop) => (
              <Card 
                key={crop.id} 
                title={crop.name} 
                icon={<Sprout size={18} />}
                className="relative overflow-hidden"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-semibold text-neutral-900">{crop.field}</p>
                      <p className="text-xs text-neutral-500">{crop.area} Hectares</p>
                    </div>
                    <Badge variant={getStatusVariant(crop.status)}>{crop.status}</Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-neutral-500">Croissance estimée</span>
                      <span className="font-bold">75%</span>
                    </div>
                    <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                      <div className="w-3/4 h-full bg-emerald-500 rounded-full"></div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 pt-2 text-xs text-neutral-600">
                    <div className="flex items-center gap-1">
                      <Calendar size={12} className="text-emerald-500" />
                      Semé: {new Date(crop.plantedDate).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle2 size={12} className="text-emerald-500" />
                      Récolte: {new Date(crop.estimatedHarvest).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card title="Plan des Parcelles" icon={<Map size={18} />}>
            <div className="aspect-square bg-neutral-100 rounded-xl flex items-center justify-center border-2 border-dashed border-neutral-200">
               <div className="text-center p-6">
                  <Map size={32} className="mx-auto text-neutral-300 mb-2" />
                  <p className="text-xs text-neutral-500">Intégration satellite disponible prochainement</p>
               </div>
            </div>
          </Card>

          <Card title="Analyses du Sol" icon={<Activity size={18} />}>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-neutral-600">pH moyen</span>
                <span className="font-bold">6.8</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-neutral-600">Azote (N)</span>
                <span className="font-bold text-emerald-600 text-xs">OPTIMAL</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-neutral-600">Humidité moyenne</span>
                <span className="font-bold text-blue-600">42%</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Calendar({ size, className }: { size: number, className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  );
}
