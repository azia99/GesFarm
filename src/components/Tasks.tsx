import { Plus, Search, ClipboardCheck, Clock, ListFilter, AlertCircle } from 'lucide-react';
import { Card, Button, Input, Badge } from './UI';
import { Task } from '../types';
import { useState } from 'react';

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Vaccination Bovins', description: 'Rappel annuel pour le troupeau de l\'étable A', dueDate: '2024-05-18', priority: 'high', completed: false, category: 'livestock' },
    { id: '2', title: 'Irrigation Nord', description: 'Cycle de 4h pour le blé', dueDate: '2024-05-15', priority: 'medium', completed: true, category: 'crops' },
    { id: '3', title: 'Vidange Tracteur', description: 'Entretien des 500h', dueDate: '2024-05-20', priority: 'medium', completed: false, category: 'equipment' },
    { id: '4', title: 'Commande Semences', description: 'Preparation saison automne', dueDate: '2024-05-25', priority: 'low', completed: false, category: 'general' },
  ]);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-neutral-200">
        <div className="flex flex-1 w-full gap-4">
          <Input placeholder="Rechercher une tâche..." icon={Search} />
          <Button variant="outline"><ListFilter size={18} /> Filtrer</Button>
        </div>
        <Button><Plus size={18} /> Nouvelle tâche</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <Card title="À Faire">
            <div className="space-y-2">
              {tasks.filter(t => !t.completed).map(task => (
                <div key={task.id} className="group p-4 rounded-xl border border-neutral-100 hover:border-emerald-200 hover:bg-emerald-50/20 transition-all flex items-start gap-4">
                  <button 
                    onClick={() => toggleTask(task.id)}
                    className="mt-1 w-5 h-5 rounded-full border-2 border-neutral-200 flex items-center justify-center text-transparent hover:text-emerald-500 hover:border-emerald-500 transition-colors"
                  >
                    <ClipboardCheck size={12} />
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-neutral-900">{task.title}</h4>
                      <Badge variant={task.priority === 'high' ? 'error' : task.priority === 'medium' ? 'warning' : 'neutral'}>
                        {task.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-neutral-500 mt-1">{task.description}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center gap-1 text-[10px] text-neutral-400 font-bold uppercase tracking-wider">
                        <Clock size={12} /> {new Date(task.dueDate).toLocaleDateString()}
                      </div>
                      <div className="px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-500 text-[9px] font-bold uppercase">
                        {task.category}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Terminées" className="opacity-60">
            <div className="space-y-2">
              {tasks.filter(t => t.completed).map(task => (
                <div key={task.id} className="p-4 rounded-xl border border-neutral-50 bg-neutral-50/50 flex items-start gap-4">
                  <button 
                    onClick={() => toggleTask(task.id)}
                    className="mt-1 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white"
                  >
                    <ClipboardCheck size={12} />
                  </button>
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-neutral-400 line-through">{task.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Résumé de la semaine" icon={<ClipboardCheck size={18} />}>
            <div className="space-y-6">
              <div className="text-center py-4">
                <p className="text-4xl font-bold text-emerald-600">65%</p>
                <p className="text-xs text-neutral-500 font-medium mt-1">Objectifs complétés</p>
              </div>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Élevage</span>
                    <span>2/5</span>
                  </div>
                  <div className="w-full h-1.5 bg-neutral-100 rounded-full">
                    <div className="w-2/5 h-full bg-rose-400 rounded-full"></div>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Agriculture</span>
                    <span>8/10</span>
                  </div>
                  <div className="w-full h-1.5 bg-neutral-100 rounded-full">
                    <div className="w-4/5 h-full bg-emerald-400 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100">
             <div className="flex gap-3">
                <AlertCircle className="text-amber-600 shrink-0" size={20} />
                <div>
                   <h4 className="text-sm font-bold text-amber-900">Conseil d'expert</h4>
                   <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                     Le temps sec prévu pour les 3 prochains jours est idéal pour l'entretien mécanique extérieur.
                   </p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
