import { Plus, Search, Package, AlertTriangle, TrendingDown, Clock, Tag } from 'lucide-react';
import { Card, Button, Input, Badge } from './UI';
import { InventoryItem } from '../types';

export default function Inventory() {
  const items: InventoryItem[] = [
    { id: '1', name: 'Aliment Bovin Croissance', quantity: 2400, unit: 'kg', category: 'feed', reorderPoint: 500 },
    { id: '2', name: 'Semences Maïs', quantity: 150, unit: 'kg', category: 'seeds', reorderPoint: 200 },
    { id: '3', name: 'Azote Liquide', quantity: 80, unit: 'L', category: 'fertilizer', reorderPoint: 100 },
    { id: '4', name: 'Kit Réparation Clôture', quantity: 5, unit: 'unités', category: 'tools', reorderPoint: 2 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-3 space-y-6">
          <div className="flex gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-neutral-200">
            <Input placeholder="Rechercher dans les stocks..." icon={Search} className="flex-1" />
            <Button variant="outline"><Tag size={18} /> Catégories</Button>
            <Button><Plus size={18} /> Nouvel article</Button>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-100">
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-500">Article</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-500">Catégorie</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-500">Quantité</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-500">Statut</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-neutral-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold text-neutral-900">{item.name}</p>
                      <p className="text-[10px] text-neutral-400 font-medium uppercase tracking-wider">ID: STOCK-{item.id}</p>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="neutral">{item.category}</Badge>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-neutral-800">{item.quantity} {item.unit}</span>
                    </td>
                    <td className="px-6 py-4">
                      {item.quantity <= item.reorderPoint ? (
                        <div className="flex items-center gap-1.5 text-rose-500">
                          <AlertTriangle size={14} />
                          <span className="text-[10px] font-bold uppercase tracking-wider">Réapprovisionner</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-emerald-500">
                          <Package size={14} />
                          <span className="text-[10px] font-bold uppercase tracking-wider">En stock</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm">Ajuster</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
           <Card title="Articles Critiques" icon={<AlertTriangle size={18} />}>
              <div className="space-y-4">
                 {items.filter(i => i.quantity <= i.reorderPoint).map(item => (
                   <div key={item.id} className="p-3 bg-rose-50 rounded-xl border border-rose-100 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-rose-900">{item.name}</p>
                        <p className="text-[10px] text-rose-600 mt-0.5">Rupture imminente</p>
                      </div>
                      <Button variant="danger" size="sm" className="h-8 px-2"><Plus size={14} /></Button>
                   </div>
                 ))}
              </div>
           </Card>

           <Card title="Historique Sorties" icon={<Clock size={18} />}>
              <div className="space-y-4">
                 {[1, 2, 3].map(i => (
                   <div key={i} className="flex gap-3 border-l-2 border-neutral-100 pl-4 py-1">
                      <div>
                         <p className="text-xs font-bold text-neutral-800">Utilisation Engrais</p>
                         <p className="text-[10px] text-neutral-400">Il y a 2h • Parcelle Nord</p>
                      </div>
                   </div>
                 ))}
              </div>
           </Card>

           <div className="p-6 bg-emerald-600 rounded-2xl text-white">
              <TrendingDown size={24} className="mb-4 text-emerald-100" />
              <h4 className="text-sm font-bold">Optimisation Stock</h4>
              <p className="text-[10px] text-emerald-100 mt-2 leading-relaxed opacity-80">
                Vous avez réduit vos pertes d'aliments de 15% grâce à une meilleure rotation.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
