import { 
  Beef, 
  Sprout, 
  AlertTriangle, 
  TrendingUp, 
  Plus, 
  CheckCircle2, 
  Clock,
  Droplets,
  ThermometerSun,
  Wind
} from 'lucide-react';
import { Card, Button, Badge } from './UI';
import { motion } from 'motion/react';

export default function Dashboard() {
  const stats = [
    { label: 'Bétail Total', value: '142', unit: 'têtes', icon: Beef, color: 'text-rose-600', bg: 'bg-rose-50' },
    { label: 'Cultures', value: '45.8', unit: 'ha', icon: Sprout, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Tâches du jour', value: '12', unit: 'en cours', icon: CheckCircle2, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Performance', value: '+12%', unit: 'vs mois dernier', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
  ];

  const recentTasks = [
    { id: '1', title: 'Vaccination des bovins', priority: 'high', time: 'Dans 2h' },
    { id: '2', title: 'Irrigation secteur Nord', priority: 'medium', time: 'Aujourd\'hui' },
    { id: '3', title: 'Vérification stock aliments', priority: 'low', time: 'Demain' },
  ];

  const alerts = [
    { id: '1', type: 'warning', message: 'Niveau d\'eau bas dans le silo B' },
    { id: '2', type: 'error', message: 'Panne détectée système traite auto' },
  ];

  return (
    <div className="space-y-8">
      {/* Weather & Env Snapshot */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 glass rounded-2xl p-6 flex items-center justify-between border-emerald-100">
          <div className="flex gap-8">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><ThermometerSun size={24} /></div>
              <div>
                <p className="text-xs text-neutral-500 font-medium uppercase">Température</p>
                <p className="text-xl font-bold">24°C</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-cyan-50 text-cyan-600 rounded-xl"><Droplets size={24} /></div>
              <div>
                <p className="text-xs text-neutral-500 font-medium uppercase">Humidité</p>
                <p className="text-xl font-bold">65%</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-neutral-100 text-neutral-600 rounded-xl"><Wind size={24} /></div>
              <div>
                <p className="text-xs text-neutral-500 font-medium uppercase">Vent</p>
                <p className="text-xl font-bold">12 km/h</p>
              </div>
            </div>
          </div>
          <div className="hidden lg:block text-right">
            <p className="text-neutral-500 text-sm font-medium">Bonne journée pour les semis</p>
            <p className="text-emerald-600 text-xs font-bold uppercase tracking-widest mt-1">Recommandé</p>
          </div>
        </div>
        
        <div className="bg-emerald-600 rounded-2xl p-6 text-white shadow-lg shadow-emerald-200 flex flex-col justify-between">
          <p className="text-emerald-100 text-xs font-bold uppercase tracking-widest">Aperçu financier</p>
          <div className="mt-2">
            <h4 className="text-2xl font-bold">12,450.00 €</h4>
            <p className="text-emerald-100 text-xs">+5.4% ce mois</p>
          </div>
          <div className="mt-4">
            <Button variant="secondary" size="sm" className="bg-emerald-700/50 hover:bg-emerald-700/80 border-none w-full">Détails financiers</Button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm"
          >
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
              <stat.icon size={24} />
            </div>
            <p className="text-sm text-neutral-500 font-medium">{stat.label}</p>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-bold text-neutral-900">{stat.value}</span>
              <span className="text-xs text-neutral-400 font-medium">{stat.unit}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Alerts & Notifications */}
        <div className="lg:col-span-1 space-y-6">
          <Card title="Alertes Actives" icon={<AlertTriangle size={18} />}>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div 
                  key={alert.id} 
                  className={`p-4 rounded-xl border flex gap-3 ${
                    alert.type === 'error' ? 'bg-rose-50 border-rose-100' : 'bg-amber-50 border-amber-100'
                  }`}
                >
                  <div className={alert.type === 'error' ? 'text-rose-600' : 'text-amber-600'}>
                    <AlertTriangle size={20} />
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-semibold ${alert.type === 'error' ? 'text-rose-900' : 'text-amber-900'}`}>
                      {alert.message}
                    </p>
                    <button className="text-[10px] font-bold uppercase tracking-wider mt-1 hover:underline">Voir l'évènement</button>
                  </div>
                </div>
              ))}
              <Button variant="outline" size="sm" className="w-full">Toutes les alertes</Button>
            </div>
          </Card>

          <Card title="Calendrier Santé" icon={<Clock size={18} />}>
            <p className="text-sm text-neutral-500 mb-4">Prochains évènements vétérinaires</p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="flex flex-col items-center">
                  <span className="text-xs font-bold text-neutral-900">18</span>
                  <span className="text-[10px] font-medium text-neutral-500 uppercase">Mai</span>
                </div>
                <div className="flex-1 border-l pl-4 border-neutral-200 group-hover:border-emerald-500 transition-colors">
                  <p className="text-sm font-semibold text-neutral-800">Césarienne vache #42</p>
                  <p className="text-xs text-neutral-500">Box 4 • 09:00</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Tasks & Productivity */}
        <div className="lg:col-span-2 space-y-6">
          <Card 
            title="Tâches Prioritaires" 
            icon={<ClipboardCheck size={18} />}
            action={<Button variant="ghost" size="sm"><Plus size={16} /> Ajouter</Button>}
          >
            <div className="divide-y divide-neutral-100">
              {recentTasks.map((task) => (
                <div key={task.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full border-2 border-neutral-100 flex items-center justify-center text-neutral-300 group-hover:text-emerald-500 group-hover:border-emerald-500 transition-all cursor-pointer">
                      <div className="w-4 h-4 rounded-full bg-current opacity-0 group-hover:opacity-20"></div>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900">{task.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={task.priority === 'high' ? 'error' : task.priority === 'medium' ? 'warning' : 'neutral'}>
                          {task.priority === 'high' ? 'Urgent' : task.priority === 'medium' ? 'Normal' : 'Basse'}
                        </Badge>
                        <span className="text-[10px] text-neutral-400 font-medium uppercase flex items-center gap-1">
                          <Clock size={10} /> {task.time}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100">Gérer</Button>
                </div>
              ))}
            </div>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Card title="Utilisation de l'eau" icon={<Droplets size={18} />}>
                <div className="h-24 flex items-end gap-1 px-2">
                  {[40, 60, 45, 80, 50, 90, 75].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      className="flex-1 bg-blue-100 rounded-t-sm hover:bg-blue-300 transition-colors"
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-[10px] text-neutral-400 font-bold uppercase tracking-wider">
                  <span>Lun</span>
                  <span>Dim</span>
                </div>
             </Card>
             <Card title="État de l'Inventaire" icon={<Package size={18} />}>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-neutral-600">Aliment Bovin</span>
                      <span className="font-bold">2.4 T</span>
                    </div>
                    <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                      <div className="w-4/5 h-full bg-emerald-500"></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-neutral-600">Engrais Azoté</span>
                      <span className="font-bold text-rose-500">150 kg</span>
                    </div>
                    <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                      <div className="w-[15%] h-full bg-rose-500"></div>
                    </div>
                  </div>
                </div>
             </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
