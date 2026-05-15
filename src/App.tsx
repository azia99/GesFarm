import { useState } from 'react';
import Sidebar, { Header } from './components/Navigation';
import Dashboard from './components/Dashboard';
import Livestock from './components/Livestock';
import Crops from './components/Crops';
import Tasks from './components/Tasks';
import Inventory from './components/Inventory';
import AIAssistant from './components/AIAssistant';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'livestock': return <Livestock />;
      case 'crops': return <Crops />;
      case 'tasks': return <Tasks />;
      case 'inventory': return <Inventory />;
      default: return <Dashboard />;
    }
  };

  const currentTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Tableau de bord';
      case 'livestock': return 'Gestion du Bétail';
      case 'crops': return 'Suivi des Cultures';
      case 'tasks': return 'Tâches & Travaux';
      case 'inventory': return 'Gestion des Stocks';
      default: return 'Tableau de bord';
    }
  };

  return (
    <div className="flex min-h-screen bg-neutral-50">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 flex flex-col">
        <Header title={currentTitle()} />
        
        <div className="flex-1 p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="max-w-7xl mx-auto"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      
      <AIAssistant />
    </div>
  );
}
