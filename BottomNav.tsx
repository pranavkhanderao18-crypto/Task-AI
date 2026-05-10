import { LayoutDashboard, StickyNote, Settings, CalendarDays, Timer } from 'lucide-react';
import { motion } from 'motion/react';
import { Tab } from '../App';

import { useGlobalState } from '../context/GlobalState';

interface BottomNavProps {
  activeTab: Tab;
  onChange: (tab: Tab) => void;
}

export function BottomNav({ activeTab, onChange }: BottomNavProps) {
  const { isAiModalOpen } = useGlobalState();
  
  const tabs = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Home' },
    { id: 'calendar', icon: CalendarDays, label: 'Schedule' },
    { id: 'focus', icon: Timer, label: 'Focus' },
    { id: 'notes', icon: StickyNote, label: 'Notes' },
    { id: 'settings', icon: Settings, label: 'Settings' }
  ] as const;

  return (
    <motion.div 
      initial={false}
      animate={{ y: isAiModalOpen ? 150 : 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed bottom-[env(safe-area-inset-bottom,24px)] left-0 right-0 flex justify-center z-50 px-6 pointer-events-none"
    >
      <div className="bg-[#111]/80 backdrop-blur-xl border border-white/10 rounded-full px-4 sm:px-6 py-3 flex items-center w-full max-w-md justify-around sm:justify-between shadow-2xl pointer-events-auto overflow-x-auto no-scrollbar">
        {tabs.map(({ id, icon: Icon, label }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => onChange(id as Tab)}
              className={`flex flex-col items-center justify-center gap-1 flex-1 sm:w-14 relative outline-none transition-colors duration-300 ${
                isActive ? 'text-white' : 'text-white/40 hover:text-white'
              }`}
            >
              <Icon 
                className="w-5 h-5 mb-0.5"
                strokeWidth={isActive ? 3 : 2}
              />
              <span className="text-[9px] font-black uppercase tracking-tighter sm:text-[10px]">
                {label}
              </span>
              {isActive && (
                <div className="absolute -bottom-3 w-6 h-[2px] bg-orange-500 rounded-full opacity-100" />
              )}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
