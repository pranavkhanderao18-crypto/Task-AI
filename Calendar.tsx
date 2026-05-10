import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { useGlobalState } from '../context/GlobalState';

interface CalendarProps {
  onOpenCreator: () => void;
}

export function Calendar({ onOpenCreator }: CalendarProps) {
  const { events } = useGlobalState();
  const [weekStart, setWeekStart] = useState(() => {
    const d = new Date();
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.getFullYear(), d.getMonth(), diff);
  });
  
  const [selectedDate, setSelectedDate] = useState(() => new Date());

  const handlePrevWeek = () => {
    const newDate = new Date(weekStart);
    newDate.setDate(newDate.getDate() - 7);
    setWeekStart(newDate);
  };

  const handleNextWeek = () => {
    const newDate = new Date(weekStart);
    newDate.setDate(newDate.getDate() + 7);
    setWeekStart(newDate);
  };

  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  
  const dates = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + i);
    return d;
  });

  const monthName = weekStart.toLocaleString('default', { month: 'long' }).toUpperCase();
  
  const selectedDateStr = selectedDate.toISOString().split('T')[0];
  const todaysEvents = events.filter(e => {
     // rudimentary check for matching dates
     try {
       return new Date(e.date).toISOString().split('T')[0] === selectedDateStr;
     } catch (err) {
       return e.date === selectedDate.toLocaleDateString();
     }
  });

  // some hardcoded events for display sake if none exists
  const displayEvents = todaysEvents.length > 0 ? todaysEvents : [
    { id: 'hc1', time: '09:00', title: 'Q3 Presentation Review', location: 'Boardroom A' },
    { id: 'hc2', time: '12:30', title: 'Lunch w/ Sarah', location: 'Downtown Cafe', highlight: true },
    { id: 'hc3', time: '14:00', title: 'Draft update email', location: 'Focus Time' }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="pb-32 pt-8 px-5 lg:px-8 max-w-3xl mx-auto w-full flex flex-col gap-6"
    >
      <header className="flex justify-between items-end mb-2 border-b-2 border-white/10 pb-4">
        <h1 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase text-white">Schedule</h1>
        <div className="flex items-center gap-4 mb-1">
          <p className="text-xs sm:text-sm uppercase tracking-widest font-bold opacity-60 text-white/60 hidden sm:block">{monthName}</p>
          <div className="flex gap-2">
            <button onClick={handlePrevWeek} className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 text-white/60 hover:text-white transition-all">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={handleNextWeek} className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 text-white/60 hover:text-white transition-all">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Week View */}
      <div className="bg-[#1A1A1A] rounded-3xl p-6 flex flex-col overflow-x-auto">
        <div className="flex justify-between items-center w-full min-w-[300px]">
          {dates.map((date, i) => {
            const isSelected = selectedDate.toDateString() === date.toDateString();
            return (
              <div key={i} className="flex flex-col items-center gap-3">
                <span className={`text-[10px] font-bold uppercase tracking-widest ${isSelected ? 'text-orange-500' : 'text-white/40'}`}>
                  {weekDays[i]}
                </span>
                <div 
                  onClick={() => setSelectedDate(date)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-black cursor-pointer transition-colors ${isSelected ? 'bg-orange-500 text-black' : 'text-white hover:bg-white/5'}`}
                >
                  {date.getDate()}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Timeline */}
      <div className="flex flex-col gap-4 mt-2">
        <h2 className="text-xs uppercase tracking-widest text-white/40 font-bold mb-2">Events & Meetings</h2>

        {displayEvents.map((evt: any) => {
          const isHighlight = evt.highlight || false;
          let hourStr = '12';
          let ampm = 'PM';
          if (evt.time) {
            const match = evt.time.match(/(\d+):(\d+)\s*(AM|PM)?/i);
            if (match) {
               let h = parseInt(match[1]);
               const m = match[2];
               ampm = h >= 12 ? 'PM' : 'AM';
               hourStr = match[1] + ':' + match[2];
            } else {
               hourStr = evt.time;
            }
          }

          return (
            <div key={evt.id} className="flex gap-4 group cursor-pointer">
              <div className="w-14 sm:w-16 flex flex-col items-end pt-1">
                <span className={`text-sm font-mono font-bold ${isHighlight ? 'text-orange-500' : 'text-white/60 group-hover:text-white'} transition-colors`}>{hourStr}</span>
                <span className={`text-[10px] font-mono ${isHighlight ? 'text-orange-500/60' : 'text-white/40'}`}>{ampm}</span>
              </div>
              <div className="w-px bg-white/10 relative">
                <div className={`absolute top-2 -left-1 w-2 h-2 rounded-full transition-colors ${isHighlight ? 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)] -left-1.5 w-3 h-3' : 'bg-white/20 group-hover:bg-orange-500'}`}></div>
              </div>
              <div className={`flex-1 rounded-2xl p-5 transition-all ${isHighlight ? 'bg-orange-500 text-black' : 'bg-[#1A1A1A] border border-white/5 group-hover:border-white/20'}`}>
                <h3 className={`text-xl leading-tight mb-2 ${isHighlight ? 'font-black uppercase tracking-tight' : 'font-bold'}`}>{evt.title}</h3>
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold uppercase tracking-widest ${isHighlight ? 'opacity-70 text-black' : 'text-white/40'}`}>{evt.location || 'No Location specified'}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Action Button */}
      <button onClick={onOpenCreator} className="fixed bottom-28 right-5 w-14 h-14 bg-orange-500 text-black rounded-full flex items-center justify-center shadow-lg hover:bg-orange-400 active:scale-95 transition-all outline-none focus:ring-4 focus:ring-orange-500/20 md:absolute md:-right-8 lg:-right-20 xl:fixed">
        <Plus className="w-7 h-7" strokeWidth={3} />
      </button>
    </motion.div>
  );
}
