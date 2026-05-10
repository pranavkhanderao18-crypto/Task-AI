import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Square, Plus, Settings2, BellRing, ChevronLeft } from 'lucide-react';

interface TimerPreset {
  id: string;
  label: string;
  minutes: number;
}

const defaultPresets: TimerPreset[] = [
  { id: '1', label: 'Pomodoro', minutes: 25 },
  { id: '2', label: 'Short Break', minutes: 5 },
  { id: '3', label: 'Deep Work', minutes: 60 },
];

export function FocusTimer() {
  const [presets, setPresets] = useState<TimerPreset[]>(defaultPresets);
  const [activeTimer, setActiveTimer] = useState<TimerPreset | null>(null);
  
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [showCustom, setShowCustom] = useState(false);
  
  const [customLabel, setCustomLabel] = useState('Custom Timer');
  const [customMinutes, setCustomMinutes] = useState('15');

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create a simple beep sound using a data URI if possible
    // We'll use a reliable base64 mp3 string, or fallback to AudioContext if needed
    // A simplest way is to use a standard valid beep URL or create an AudioContext on start
    audioRef.current = new Audio('data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU'+Array(100).join('A'));
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            playNotification();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (isRunning && timeLeft === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const playNotification = () => {
    // Try to play sound
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
      
      // Beep pattern
      osc.start();
      gainNode.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 1);
      osc.stop(ctx.currentTime + 1);
    } catch (e) {
      // Fallback or ignore
    }
    
    // Also try Notification API
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Timer Complete!', {
        body: `${activeTimer?.label ?? 'Focus timer'} has finished.`,
      });
    } else if ('Notification' in window && Notification.permission !== 'denied') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          new Notification('Timer Complete!', {
            body: `${activeTimer?.label ?? 'Focus timer'} has finished.`,
          });
        }
      });
    }
  };

  const startTimer = (preset: TimerPreset) => {
    setActiveTimer(preset);
    setTimeLeft(preset.minutes * 60);
    setIsRunning(true);
  };

  const handleCustomStart = () => {
    const mins = parseInt(customMinutes);
    if (isNaN(mins) || mins <= 0) return;
    
    const newPreset: TimerPreset = {
      id: Math.random().toString(),
      label: customLabel || 'Custom Timer',
      minutes: mins
    };
    
    startTimer(newPreset);
    setShowCustom(false);
  };

  const togglePause = () => {
    setIsRunning(!isRunning);
  };

  const cancelTimer = () => {
    setIsRunning(false);
    setTimeLeft(0);
    setActiveTimer(null);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const totalTime = activeTimer ? activeTimer.minutes * 60 : 1;
  const progress = activeTimer ? ((totalTime - timeLeft) / totalTime) * 100 : 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="pb-32 pt-8 px-5 lg:px-8 max-w-3xl mx-auto w-full flex flex-col gap-6 h-full"
    >
      <header className="flex justify-between items-end mb-2 border-b-2 border-white/10 pb-4">
        <h1 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase text-white">Focus</h1>
        {activeTimer && (
          <p className="text-xs sm:text-sm uppercase tracking-widest font-bold text-orange-500 mb-1 animate-pulse">Running</p>
        )}
      </header>

      <div className="flex-1 flex flex-col items-center justify-center -mt-10">
        <AnimatePresence mode="wait">
          {!activeTimer && !showCustom && (
            <motion.div 
              key="presets"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full flex flex-col gap-4"
            >
              <h2 className="text-xs uppercase tracking-widest text-white/40 font-bold mb-2">Select a Timer</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {presets.map(preset => (
                  <button 
                    key={preset.id}
                    onClick={() => startTimer(preset)}
                    className="bg-[#1A1A1A] border border-white/10 hover:border-orange-500 p-6 rounded-3xl flex flex-col items-start gap-2 transition-all outline-none group text-left relative overflow-hidden"
                  >
                    <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                      <Settings2 className="w-32 h-32 text-orange-500" />
                    </div>
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] group-hover:text-orange-500 transition-colors">{preset.minutes} Minutes</span>
                    <span className="text-2xl font-black text-white uppercase tracking-tight">{preset.label}</span>
                  </button>
                ))}
                
                <button 
                  onClick={() => setShowCustom(true)}
                  className="bg-transparent border-2 border-dashed border-white/20 hover:border-white p-6 rounded-3xl flex flex-col items-center justify-center gap-3 transition-all outline-none text-center min-h-[120px]"
                >
                  <Plus className="w-8 h-8 text-white/40 group-hover:text-white" />
                  <span className="text-xs font-bold text-white/40 uppercase tracking-widest">Create Custom</span>
                </button>
              </div>
            </motion.div>
          )}

          {showCustom && !activeTimer && (
            <motion.div
              key="custom"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full bg-[#1A1A1A] p-8 rounded-3xl border border-white/10"
            >
              <div className="flex items-center gap-4 mb-8">
                <button onClick={() => setShowCustom(false)} className="w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white/10 transition-colors outline-none">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h2 className="text-xl font-black uppercase tracking-tight">Custom Timer</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-2 block">Duration (Minutes)</label>
                  <input 
                    type="number"
                    min="1"
                    value={customMinutes}
                    onChange={(e) => setCustomMinutes(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white font-black text-2xl outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-2 block">Timer Label</label>
                  <input 
                    type="text"
                    value={customLabel}
                    onChange={(e) => setCustomLabel(e.target.value)}
                    placeholder="e.g. Reading, Coding..."
                    className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white font-bold outline-none focus:border-orange-500 transition-colors uppercase"
                  />
                </div>
                
                <button 
                  onClick={handleCustomStart}
                  className="w-full bg-orange-500 text-black font-black uppercase tracking-widest py-4 rounded-xl hover:bg-orange-400 active:scale-95 transition-all outline-none"
                >
                  Start Timer
                </button>
              </div>
            </motion.div>
          )}

          {activeTimer && (
            <motion.div 
              key="active"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full flex flex-col items-center gap-12"
            >
              <div className="flex flex-col items-center">
                 <span className="text-sm font-bold text-orange-500 uppercase tracking-[0.2em] mb-4">{activeTimer.label}</span>
                 
                 {/* Circle Progress Timer */}
                 <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
                    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full transform -rotate-90">
                      <circle 
                        cx="50" cy="50" r="48" 
                        className="stroke-white/5 fill-transparent" strokeWidth="2" 
                      />
                      <circle 
                        cx="50" cy="50" r="48" 
                        className="stroke-orange-500 fill-transparent transition-all duration-1000 ease-linear" 
                        strokeWidth="2"
                        strokeDasharray="301.59"
                        strokeDashoffset={301.59 - ((301.59 * progress) / 100)}
                      />
                    </svg>
                    <div className="text-center font-mono z-10">
                      <div className="text-6xl sm:text-7xl font-black text-white tracking-tighter">
                        {formatTime(timeLeft)}
                      </div>
                      <div className="text-[10px] uppercase font-bold text-white/40 tracking-widest mt-2">
                        {timeLeft === 0 ? 'Finished' : isRunning ? 'Remaining' : 'Paused'}
                      </div>
                    </div>
                 </div>
              </div>

              <div className="flex items-center gap-6">
                <button 
                  onClick={togglePause}
                  className="w-20 h-20 rounded-full bg-orange-500 text-black flex items-center justify-center hover:bg-orange-400 active:scale-95 transition-all outline-none shadow-lg shadow-orange-500/20"
                >
                  {isRunning ? <Pause className="w-8 h-8 fill-black" /> : <Play className="w-8 h-8 fill-black" />}
                </button>
                <button 
                  onClick={cancelTimer}
                  className="w-16 h-16 rounded-full border-2 border-white/20 text-white/60 flex items-center justify-center hover:bg-white/10 hover:text-white hover:border-white transition-all outline-none"
                >
                  <Square className="w-6 h-6 fill-current" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
