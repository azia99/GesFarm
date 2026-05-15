import { 
  LayoutDashboard, 
  Beef, 
  Sprout, 
  ClipboardCheck, 
  Package, 
  Settings,
  LogOut,
  Bell,
  User
} from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Tableau de bord' },
    { id: 'livestock', icon: Beef, label: 'Bétail' },
    { id: 'crops', icon: Sprout, label: 'Cultures' },
    { id: 'tasks', icon: ClipboardCheck, label: 'Tâches' },
    { id: 'inventory', icon: Package, label: 'Inventaire' },
  ];

  return (
    <aside className="w-64 h-screen border-r border-neutral-200 flex flex-col bg-white sticky top-0">
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
            <Sprout size={24} />
          </div>
          <h1 className="font-display text-xl font-bold tracking-tight text-neutral-900">AgriGest</h1>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group ${
                isActive 
                  ? 'bg-emerald-50 text-emerald-700 shadow-sm' 
                  : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'
              }`}
            >
              <item.icon className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} size={20} />
              {item.label}
              {isActive && (
                <motion.div 
                  layoutId="active-pill"
                  className="ml-auto w-1 h-3 bg-emerald-500 rounded-full"
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-neutral-100">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-neutral-50 transition-colors cursor-pointer mb-2">
          <div className="w-8 h-8 rounded-full bg-neutral-200 flex items-center justify-center">
            <User size={16} className="text-neutral-500" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-semibold text-neutral-900 truncate">Jean Fermier</p>
            <p className="text-[10px] text-neutral-500 truncate">jean@ferme.fr</p>
          </div>
        </div>
        
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition-all">
          <LogOut size={20} />
          Déconnexion
        </button>
      </div>
    </aside>
  );
}

export function Header({ title }: { title: string }) {
  return (
    <header className="h-20 border-b border-neutral-200 bg-white/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10">
      <h2 className="font-display text-2xl font-bold text-neutral-900">{title}</h2>
      
      <div className="flex items-center gap-4">
        <button className="p-2.5 rounded-full hover:bg-neutral-100 text-neutral-500 relative transition-all active:scale-90">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>
        <button className="p-2.5 rounded-full hover:bg-neutral-100 text-neutral-500 transition-all active:scale-90">
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
}
