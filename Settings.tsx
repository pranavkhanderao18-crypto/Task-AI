import { motion } from 'motion/react';
import { User, Bell, Shield, Moon, CircleHelp, LogOut, ChevronRight } from 'lucide-react';

export function Settings() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="pb-32 pt-8 px-5 lg:px-8 max-w-3xl mx-auto w-full flex flex-col gap-6"
    >
      <header className="mb-2 border-b-2 border-white/10 pb-4">
        <h1 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase text-white">Settings</h1>
      </header>

      {/* Profile Section */}
      <div className="bg-[#111] border border-white/10 rounded-3xl p-6 flex items-center gap-5 hover:bg-white/5 transition-colors cursor-pointer">
        <div className="w-16 h-16 bg-gradient-to-tr from-orange-500 to-yellow-300 rounded-full flex items-center justify-center text-black text-xl font-bold shadow-inner flex-shrink-0">
          PK
        </div>
        <div className="flex-1 overflow-hidden">
          <h2 className="font-bold text-white text-2xl tracking-tight truncate">Pranav K.</h2>
          <p className="text-white/40 text-xs uppercase tracking-widest font-bold truncate mt-1">pranavkhanderao45@...com</p>
        </div>
        <button className="text-black text-xs uppercase tracking-widest font-bold px-4 py-2 bg-white rounded-full hover:bg-gray-200 transition-colors">
          Edit
        </button>
      </div>

      <div className="bg-orange-500 text-black p-6 rounded-3xl">
        <h2 className="text-xs uppercase tracking-widest font-black mb-6">Quick Settings</h2>
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <span className="font-bold text-sm uppercase tracking-wider">Sync Mode</span>
            <div className="w-10 h-5 bg-black rounded-full relative cursor-pointer">
               <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm"></div>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-bold text-sm uppercase tracking-wider">Focus Mode</span>
            <div className="w-10 h-5 bg-black/20 rounded-full relative cursor-pointer">
               <div className="absolute left-1 top-1 w-3 h-3 bg-black rounded-full shadow-sm"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Options */}
      <div className="bg-[#1A1A1A] rounded-3xl overflow-hidden flex flex-col">
        <button className="w-full p-5 flex items-center gap-4 transition-colors hover:bg-white/5 text-left border-b border-white/5 group outline-none">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0 group-hover:bg-orange-500 group-hover:text-black transition-colors">
            <User className="w-5 h-5" />
          </div>
          <div className="flex-1 font-bold text-white text-lg">Account</div>
          <ChevronRight className="w-5 h-5 text-white/20" />
        </button>
        
        <button className="w-full p-5 flex items-center gap-4 transition-colors hover:bg-white/5 text-left border-b border-white/5 group outline-none">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0 group-hover:bg-orange-500 group-hover:text-black transition-colors">
            <Bell className="w-5 h-5" />
          </div>
          <div className="flex-1 font-bold text-white text-lg">Notifications</div>
          <ChevronRight className="w-5 h-5 text-white/20" />
        </button>

        <button className="w-full p-5 flex items-center gap-4 transition-colors hover:bg-white/5 text-left border-b border-white/5 group outline-none">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0 group-hover:bg-orange-500 group-hover:text-black transition-colors">
            <Shield className="w-5 h-5" />
          </div>
          <div className="flex-1 font-bold text-white text-lg">Privacy & Security</div>
          <ChevronRight className="w-5 h-5 text-white/20" />
        </button>

        <button className="w-full p-5 flex items-center gap-4 transition-colors hover:bg-white/5 text-left border-b border-white/5 group outline-none">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0 group-hover:bg-orange-500 group-hover:text-black transition-colors">
            <Moon className="w-5 h-5" />
          </div>
          <div className="flex-1 font-bold text-white text-lg">Appearance</div>
          <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
            System <ChevronRight className="w-5 h-5 text-white/20" />
          </div>
        </button>

        <button className="w-full p-5 flex items-center gap-4 transition-colors hover:bg-white/5 text-left group outline-none">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0 group-hover:bg-orange-500 group-hover:text-black transition-colors">
            <CircleHelp className="w-5 h-5" />
          </div>
          <div className="flex-1 font-bold text-white text-lg">Help & Support</div>
          <ChevronRight className="w-5 h-5 text-white/20" />
        </button>
      </div>
      
      <button className="w-full py-5 bg-white/5 border border-white/10 rounded-2xl text-xs uppercase tracking-widest font-bold hover:bg-white/10 transition-colors text-white mt-2 flex items-center justify-center gap-2">
        <LogOut className="w-4 h-4" />
        Sign Out
      </button>

    </motion.div>
  );
}
