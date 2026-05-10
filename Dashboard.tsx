import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Circle, Plus, Clock, Calendar as CalendarIcon, MapPin, Tag as TagIcon, X, Bot } from 'lucide-react';
import { useGlobalState, Task } from '../context/GlobalState';
import { AIChatModal } from './AIChatModal';

interface DashboardProps {
  onOpenCreator: () => void;
}

export function Dashboard({ onOpenCreator }: DashboardProps) {
  const { tasks, setTasks, isAiModalOpen, setIsAiModalOpen } = useGlobalState();
  
  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const [quickTitle, setQuickTitle] = useState('');
  const [quickDate, setQuickDate] = useState('');
  const [quickTime, setQuickTime] = useState('');
  
  const [quickLocation, setQuickLocation] = useState('');
  const [showLocationInput, setShowLocationInput] = useState(false);
  
  const [quickTags, setQuickTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [showTagInput, setShowTagInput] = useState(false);
  const [showDateInput, setShowDateInput] = useState(false);
  const [showTimeInput, setShowTimeInput] = useState(false);

  const handleCreate = () => {
    if (!quickTitle.trim()) return;
    
    const newTask: Task = {
      id: Math.random().toString(),
      title: quickTitle,
      time: quickTime || 'Anytime',
      completed: false
    };
    
    setTasks([newTask, ...tasks]);

    // Reset after creating
    setQuickTitle('');
    setQuickDate('');
    setQuickTime('');
    setQuickLocation('');
    setQuickTags([]);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="pb-32 pt-8 px-5 lg:px-8 max-w-3xl mx-auto w-full flex flex-col gap-6"
    >
      <header className="flex flex-col">
        <h2 className="text-[12px] uppercase tracking-[0.4em] text-orange-500 font-black mb-2">Dashboard</h2>
        <h1 className="text-6xl sm:text-8xl font-black leading-[0.85] tracking-tighter">
          TODAY<br/>
          <span className="text-white/20">IS OCT 24</span>
        </h1>
      </header>

      {/* Stats/Summary Card */}
      <div className="bg-white text-black p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-between mt-4">
        <div className="mb-8">
          <p className="text-6xl sm:text-7xl font-black tracking-tighter mb-1">{tasks.filter(t => !t.completed).length}</p>
          <p className="text-xs sm:text-sm uppercase tracking-widest font-bold opacity-60">Tasks Due Today</p>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-end border-b-2 border-black/10 pb-2">
            <span className="font-bold uppercase text-[10px] sm:text-xs">Weekly Velocity</span>
            <span className="font-mono text-xl font-black">
              {tasks.length > 0 ? `+${Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100)}%` : '0%'}
            </span>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 6 }).map((_, i) => {
              const fillPercentage = tasks.length > 0 ? tasks.filter(t => t.completed).length / tasks.length : 0;
              const isFilled = i < Math.round(fillPercentage * 6);
              return (
                <div key={i} className={`h-4 sm:h-6 flex-1 ${isFilled ? 'bg-black' : 'bg-black/20'}`}></div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Assistant Widget */}
      <button 
        onClick={() => setIsAiModalOpen(true)}
        className="w-full bg-[#1A1A1A] border-2 border-dashed border-orange-500/30 hover:border-orange-500 p-6 rounded-3xl flex items-center justify-between group transition-all"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-orange-500/10 text-orange-500 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Bot className="w-6 h-6" />
          </div>
          <div className="text-left">
            <h3 className="font-black text-lg text-white tracking-tight">AI Assistant</h3>
            <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Create Tasks, Notes & Events</p>
          </div>
        </div>
        <Plus className="w-6 h-6 text-white/20 group-hover:text-orange-500 transition-colors" />
      </button>

      {/* Quick Create Widget */}
      <div className="bg-orange-500 text-black p-6 sm:p-8 rounded-3xl flex flex-col gap-4 mt-2">
        <div className="flex justify-between items-center mb-1">
           <h2 className="text-[10px] uppercase tracking-[0.2em] font-black opacity-60">Quick Action</h2>
           <button onClick={onOpenCreator} className="text-[10px] uppercase tracking-widest font-bold text-black border border-black/20 px-2 py-1 rounded hover:bg-black hover:text-white transition-colors">
              Advanced
           </button>
        </div>
        <div className="flex flex-col gap-4">
          <input 
             type="text" 
             value={quickTitle}
             onChange={e => setQuickTitle(e.target.value)}
             placeholder="NEW ENTRY..." 
             className="w-full bg-transparent border-b-2 border-black/20 pb-3 outline-none text-black placeholder:text-black/40 font-black text-3xl sm:text-4xl uppercase tracking-tighter focus:border-black transition-colors" 
          />
          <div className="flex flex-wrap gap-2 mt-2 items-center">
            {showDateInput ? (
              <input 
                type="date" 
                autoFocus 
                value={quickDate} 
                onChange={e => { setQuickDate(e.target.value); setShowDateInput(false); }} 
                onBlur={() => setShowDateInput(false)}
                className="px-3 py-1.5 bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-lg outline-none border border-black"
              />
            ) : (
              <button onClick={() => setShowDateInput(true)} className="px-3 py-1.5 rounded-lg border border-black/20 bg-black/5 text-[10px] font-bold text-black uppercase tracking-widest hover:bg-black hover:text-white transition-all flex items-center gap-1.5">
                <CalendarIcon className="w-3 h-3 shrink-0" /> {quickDate ? new Date(quickDate).toLocaleDateString(undefined, {month: 'short', day: 'numeric'}) : 'Today'}
              </button>
            )}
            
            {showTimeInput ? (
              <input 
                type="time" 
                autoFocus 
                value={quickTime} 
                onChange={e => { setQuickTime(e.target.value); setShowTimeInput(false); }} 
                onBlur={() => setShowTimeInput(false)}
                className="px-3 py-1.5 bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-lg outline-none border border-black"
              />
            ) : (
              <button onClick={() => setShowTimeInput(true)} className="px-3 py-1.5 rounded-lg border border-black/20 bg-black/5 text-[10px] font-bold text-black uppercase tracking-widest hover:bg-black hover:text-white transition-all flex items-center gap-1.5">
                <Clock className="w-3 h-3 shrink-0" /> {quickTime || 'Time'}
              </button>
            )}

            {showLocationInput ? (
              <input 
                type="text" 
                autoFocus 
                value={quickLocation} 
                onChange={e => setQuickLocation(e.target.value)} 
                onBlur={() => setShowLocationInput(false)}
                onKeyDown={e => {
                  if (e.key === 'Enter') setShowLocationInput(false);
                }}
                className="px-3 py-1.5 bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-lg outline-none w-28 uppercase placeholder:text-white/40 border border-black"
                placeholder="LOCATION..."
              />
            ) : (
              <button onClick={() => setShowLocationInput(true)} className="px-3 py-1.5 rounded-lg border border-black/20 bg-black/5 text-[10px] font-bold text-black uppercase tracking-widest hover:bg-black hover:text-white transition-all flex items-center gap-1.5 max-w-[120px] truncate">
                <MapPin className="w-3 h-3 shrink-0" /> <span className="truncate">{quickLocation || 'Location'}</span>
              </button>
            )}

            <AnimatePresence>
              {quickTags.map(t => (
                <motion.span 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  key={t} className="px-2 py-1 rounded-lg bg-black text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-1"
                >
                  <TagIcon className="w-2.5 h-2.5 opacity-60" /> {t}
                  <button onClick={() => setQuickTags(quickTags.filter(tag => tag !== t))} className="ml-1 hover:text-orange-500 outline-none">
                    <X className="w-3 h-3" />
                  </button>
                </motion.span>
              ))}
            </AnimatePresence>

            {showTagInput ? (
              <input 
                type="text" 
                autoFocus 
                value={tagInput} 
                onChange={e => setTagInput(e.target.value)} 
                onBlur={() => {
                   if(tagInput.trim()) setQuickTags([...quickTags, tagInput.trim()]);
                   setTagInput('');
                   setShowTagInput(false);
                }}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    if(tagInput.trim()) setQuickTags([...quickTags, tagInput.trim()]);
                    setTagInput('');
                    setShowTagInput(false);
                  }
                }}
                className="px-3 py-1.5 bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-lg outline-none w-20 border border-black placeholder:text-white/40"
                placeholder="TAG..."
              />
            ) : (
              <button onClick={() => setShowTagInput(true)} className="px-3 py-1.5 rounded-lg border border-black/20 bg-black/5 text-[10px] font-bold text-black uppercase tracking-widest hover:bg-black hover:text-white transition-all flex items-center gap-1.5">
                <TagIcon className="w-3 h-3" /> Add Tag
              </button>
            )}
          </div>
          <div className="mt-2 flex justify-end">
             <button onClick={handleCreate} className="px-8 py-3 bg-black text-white font-bold uppercase tracking-widest text-[10px] rounded-full hover:bg-gray-800 active:scale-95 transition-all shadow-[0_0_15px_rgba(0,0,0,0.2)]">
                Create
             </button>
          </div>
        </div>
      </div>

      <div className="space-y-4 mt-2">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs uppercase tracking-widest text-white/40 font-bold">Today's Tasks</h2>
        </div>

        {/* Task Items */}
        <div className="bg-[#1A1A1A] rounded-3xl overflow-hidden flex flex-col">
          {tasks.map((task, i) => (
            <div 
              key={task.id} 
              onClick={() => toggleTask(task.id)}
              className={`p-5 flex items-start gap-4 transition-colors hover:bg-white/5 cursor-pointer group ${i < tasks.length - 1 ? 'border-b border-white/5' : ''}`}
            >
              {task.completed ? (
                <CheckCircle2 className="w-6 h-6 text-orange-500 shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-6 h-6 text-white/20 group-hover:text-white/40 shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <p className={`font-bold text-lg ${task.completed ? 'text-white/50 line-through' : 'text-white'}`}>
                  {task.title}
                </p>
                <div className={`flex items-center text-xs font-mono font-bold mt-1.5 space-x-2 ${task.completed ? 'text-white/40' : 'text-orange-500'}`}>
                  <Clock className="w-3.5 h-3.5" />
                  <span>{task.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <button onClick={onOpenCreator} className="fixed bottom-28 right-5 w-14 h-14 bg-orange-500 text-black rounded-full flex items-center justify-center shadow-lg hover:bg-orange-400 active:scale-95 transition-all outline-none focus:ring-4 focus:ring-orange-500/20 md:absolute md:-right-8 lg:-right-20 xl:fixed">
        <Plus className="w-7 h-7" strokeWidth={3} />
      </button>

      <AnimatePresence>
        {isAiModalOpen && <AIChatModal onClose={() => setIsAiModalOpen(false)} />}
      </AnimatePresence>
    </motion.div>
  );
}
