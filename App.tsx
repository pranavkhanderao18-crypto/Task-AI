import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Dashboard } from './components/Dashboard';
import { Notes } from './components/Notes';
import { Settings } from './components/Settings';
import { Calendar } from './components/Calendar';
import { FocusTimer } from './components/FocusTimer';
import { BottomNav } from './components/BottomNav';
import { TaskCreator } from './components/TaskCreator';
import { GlobalStateProvider } from './context/GlobalState';

export type Tab = 'dashboard' | 'calendar' | 'focus' | 'notes' | 'settings';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isCreatingTask, setIsCreatingTask] = useState(false);

  return (
    <GlobalStateProvider>
      <div className="min-h-[100dvh] bg-[#0F0F0F] text-white relative overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto w-full scroll-smooth">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && <Dashboard key="dashboard" onOpenCreator={() => setIsCreatingTask(true)} />}
            {activeTab === 'calendar' && <Calendar key="calendar" onOpenCreator={() => setIsCreatingTask(true)} />}
            {activeTab === 'focus' && <FocusTimer key="focus" />}
            {activeTab === 'notes' && <Notes key="notes" onOpenCreator={() => setIsCreatingTask(true)} />}
            {activeTab === 'settings' && <Settings key="settings" />}
          </AnimatePresence>
        </div>
        <BottomNav activeTab={activeTab} onChange={setActiveTab} />
        
        <AnimatePresence>
          {isCreatingTask && <TaskCreator onClose={() => setIsCreatingTask(false)} />}
        </AnimatePresence>
      </div>
    </GlobalStateProvider>
  );
}

