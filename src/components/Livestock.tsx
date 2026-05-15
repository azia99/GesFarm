import { Plus, Search, Filter, Beef, MapPin, Activity, Calendar, MoreVertical, X } from 'lucide-react';
import { Card, Button, Input, Badge } from './UI';
import { Animal } from '../types';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Livestock() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [animals, setAnimals] = useState<Animal[]>([
    { id: '1', name: 'Marguerite', species: 'Bovin', breed: 'Prim\'Holstein', birthDate: '2021-03-12', status: 'healthy', location: 'Étable A', lastCheckup: '2024-05-10' },
    { id: '2', name: 'Noiraude', species: 'Bovin', breed: 'Charolaise', birthDate: '2022-06-20', status: 'quarantine', location: 'Étable B', lastCheckup: '2024-05-14' },
    { id: '3', name: 'Biquette', species: 'Caprin', breed: 'Alpine', birthDate: '2023-01-05', status: 'healthy', location: 'Pré Ouest', lastCheckup: '2024-04-22' },
    { id: '4', name: 'Turbo', species: 'Équin', breed: 'Percheron', birthDate: '2019-11-30', status: 'sick', location: 'Écurie', lastCheckup: '2024-05-12' },
  ]);

  const toggleModal = () => setShowAddModal(!showAddModal);

  const getStatusVariant = (status: Animal['status']) => {
    switch (status) {
      case 'healthy': return 'success';
      case 'sick': return 'error';
      case 'quarantine': return 'warning';
      case 'sold': return 'neutral';
      default: return 'neutral';
    }
  };

  const getStatusLabel = (status: Animal['status']) => {
    switch (status) {
      case 'healthy': return 'Bonne santé';
      case 'sick': return 'Malade';
      case 'quarantine': return 'Quarantaine';
      case 'sold': return 'Vendu';
      default: return status;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-neutral-200">
        <div className="flex flex-1 w-full gap-4">
          <Input placeholder="Rechercher un animal (nom, ID, race...)" icon={Search} />
          <Button variant="outline"><Filter size={18} /> Filtres</Button>
        </div>
        <Button onClick={toggleModal}><Plus size={18} /> Ajouter un animal</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {animals.map((animal) => (
          <Card 
            key={animal.id} 
            title={animal.name} 
            icon={<Beef size={18} />}
            action={<button className="text-neutral-400 hover:text-neutral-900"><MoreVertical size={18} /></button>}
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-neutral-400 font-bold uppercase tracking-wider mb-1">Espèce / Race</p>
                  <p className="text-sm font-semibold">{animal.species} • {animal.breed}</p>
                </div>
                <Badge variant={getStatusVariant(animal.status)}>{getStatusLabel(animal.status)}</Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-2 text-neutral-600">
                  <MapPin size={14} className="text-emerald-500" />
                  <span className="text-xs font-medium">{animal.location}</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-600">
                  <Calendar size={14} className="text-emerald-500" />
                  <span className="text-xs font-medium">Née le {new Date(animal.birthDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-600">
                  <Activity size={14} className="text-emerald-500" />
                  <span className="text-xs font-medium">Soin: {new Date(animal.lastCheckup).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2 border-t border-neutral-50 pt-4">
                <Button variant="outline" size="sm" className="flex-1">Fiche santé</Button>
                <Button variant="primary" size="sm" className="flex-1 text-xs">Déplacer</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleModal}
              className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden relative z-10"
            >
               <div className="p-6 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
                  <h3 className="text-xl font-display font-bold text-neutral-900">Nouvel Animal</h3>
                  <button onClick={toggleModal} className="p-2 hover:bg-neutral-200 rounded-xl transition-colors">
                    <X size={20} />
                  </button>
               </div>
               <div className="p-8 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider ml-1">Nom</label>
                      <Input placeholder="Ex: Marguerite" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider ml-1">Espèce</label>
                      <Input placeholder="Ex: Bovin" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider ml-1">Race</label>
                    <Input placeholder="Ex: Holstein" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider ml-1">Date de naissance</label>
                      <Input type="date" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider ml-1">Emplacement</label>
                      <Input placeholder="Ex: Étable C" />
                    </div>
                  </div>
                  <div className="pt-4 flex gap-3">
                    <Button variant="outline" className="flex-1" onClick={toggleModal}>Annuler</Button>
                    <Button className="flex-1" onClick={toggleModal}>Enregistrer</Button>
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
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
