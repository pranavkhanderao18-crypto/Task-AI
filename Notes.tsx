import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Plus, ChevronLeft, Edit2 } from 'lucide-react';
import { useGlobalState, Note } from '../context/GlobalState';

interface NotesProps {
  onOpenCreator: () => void;
}

export function Notes({ onOpenCreator }: NotesProps) {
  const { notes } = useGlobalState();
  const [activeNote, setActiveNote] = useState<Note | null>(null);

  return (
    <AnimatePresence mode="wait">
      {activeNote ? (
        <motion.div 
          key="detail"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="pb-32 pt-8 px-5 lg:px-8 max-w-3xl mx-auto w-full flex flex-col gap-6 min-h-full"
        >
          <header className="flex justify-between items-center mb-2 border-b-2 border-white/10 pb-4">
            <button onClick={() => setActiveNote(null)} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 text-white transition-all outline-none">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <p className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest">{activeNote.date}</p>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 text-white transition-all outline-none">
                <Edit2 className="w-4 h-4" />
              </button>
            </div>
          </header>

          <div className="flex-1 flex flex-col bg-[#1A1A1A] rounded-3xl p-6 sm:p-8">
            <h1 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase text-white mb-8 leading-[0.9]">{activeNote.title}</h1>
            <div className="text-white/80 text-lg leading-relaxed whitespace-pre-wrap font-medium flex-1">
              {activeNote.content}
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div 
          key="list"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="pb-32 pt-8 px-5 lg:px-8 max-w-3xl mx-auto w-full flex flex-col gap-6 min-h-full"
        >
          <header className="flex justify-between items-end mb-2 border-b-2 border-white/10 pb-4">
            <h1 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase text-white">Notes</h1>
            <p className="text-xs sm:text-sm uppercase tracking-widest font-bold opacity-60 text-white/60 mb-1">{notes.length} Active</p>
          </header>

          {/* Search */}
          <div className="relative mb-2">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-white/40" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-4 border border-white/10 bg-[#1A1A1A] rounded-2xl text-white placeholder:text-white/40 focus:ring-1 focus:ring-orange-500 sm:text-base sm:leading-6 shadow-sm outline-none transition-all font-bold tracking-tight"
              placeholder="SEARCH YOUR NOTES..."
            />
          </div>

          {/* Notes List Component */}
          <div className="bg-[#1A1A1A] rounded-3xl p-6 sm:p-8 flex flex-col">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xs uppercase tracking-widest text-white/40 font-bold">Recent Notes</h2>
              <button 
                onClick={onOpenCreator}
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/40 text-white/60 hover:text-white transition-all"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 flex flex-col">
              {notes.map((note, index) => (
                <div key={note.id} className="flex flex-col">
                  {index > 0 && <div className="w-full h-px bg-white/10 my-6"></div>}
                  <div 
                    onClick={() => setActiveNote(note)}
                    className="group cursor-pointer"
                  >
                    <p className={`text-xs font-mono mb-1 font-bold transition-colors ${index === 0 ? 'text-orange-500' : 'text-white/40 group-hover:text-orange-500'}`}>
                      {note.date}
                    </p>
                    <h3 className="text-xl font-bold leading-tight">{note.title}</h3>
                    <p className="text-sm text-white/40 mt-2 line-clamp-2">{note.content.split('\n').join(' ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button onClick={onOpenCreator} className="fixed bottom-28 right-5 w-14 h-14 bg-orange-500 text-black rounded-full flex items-center justify-center shadow-lg hover:bg-orange-400 active:scale-95 transition-all outline-none focus:ring-4 focus:ring-orange-500/20 md:absolute md:-right-8 lg:-right-20 xl:fixed">
            <Plus className="w-7 h-7" strokeWidth={3} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
