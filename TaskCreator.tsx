import { useState } from 'react';
import { motion } from 'motion/react';
import { X, Check, Folder, Tag as TagIcon, Calendar as CalendarIcon, Clock, ChevronRight, Plus, MapPin } from 'lucide-react';

interface TaskCreatorProps {
  onClose: () => void;
}

export function TaskCreator({ onClose }: TaskCreatorProps) {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [selectedFolder, setSelectedFolder] = useState('WORK');
  const [tags, setTags] = useState<string[]>(['URGENT']);
  const [newTag, setNewTag] = useState('');
  const [date, setDate] = useState<string>('');
  const [time, setTime] = useState<string>('');
  const [location, setLocation] = useState<string>('');

  const folders = ['WORK', 'PERSONAL', 'IDEAS', 'ERRANDS'];

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newTag.trim()) {
      const upperTag = newTag.trim().toUpperCase();
      if (!tags.includes(upperTag)) {
        setTags([...tags, upperTag]);
      }
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: '100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[100] bg-[#0F0F0F] text-white flex flex-col h-[100dvh]"
    >
      {/* Header */}
      <header className="flex justify-between items-center p-5 lg:px-8 border-b-2 border-white/10 shrink-0">
        <button onClick={onClose} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 text-white/60 hover:text-white transition-all outline-none">
          <X className="w-5 h-5" />
        </button>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Task Setup</span>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">New Entry</span>
        </div>
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center hover:bg-orange-400 text-black transition-all shadow-[0_0_15px_rgba(249,115,22,0.3)] outline-none">
          <Check className="w-5 h-5" strokeWidth={3} />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto w-full max-w-3xl mx-auto p-5 lg:px-8 flex flex-col gap-8 pb-32 pt-6">
        
        {/* Title Input */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-orange-500 font-black">Designation</label>
          <input 
            type="text" 
            value={title}
            onChange={e => setTitle(e.target.value)}
            autoFocus
            placeholder="TASK TITLE..." 
            className="w-full bg-transparent border-none outline-none text-white placeholder:text-white/20 font-black text-5xl sm:text-7xl uppercase tracking-tighter"
          />
        </div>

        {/* Details Input */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Additional Intelligence</label>
          <textarea 
            value={details}
            onChange={e => setDetails(e.target.value)}
            placeholder="Add contextual details or notes..."
            className="w-full bg-[#1A1A1A] border border-white/10 rounded-3xl p-5 text-white placeholder:text-white/40 focus:border-orange-500/50 outline-none transition-colors min-h-[140px] resize-none font-medium leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Folder Selection */}
          <div className="bg-[#1A1A1A] border border-white/10 rounded-3xl p-6 flex flex-col gap-5">
            <div className="flex items-center gap-2 text-white/40">
              <Folder className="w-4 h-4" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Category Folder</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {folders.map(folder => (
                <button 
                  key={folder}
                  onClick={() => setSelectedFolder(folder)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border ${
                    selectedFolder === folder 
                      ? 'bg-white text-black border-white' 
                      : 'bg-transparent text-white/40 border-white/10 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {folder}
                </button>
              ))}
              <button className="px-4 py-2 rounded-xl border border-dashed border-white/20 text-white/40 hover:text-white hover:border-white/60 transition-all flex items-center justify-center">
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Scheduling Details */}
          <div className="bg-[#1A1A1A] border border-white/10 rounded-3xl flex flex-col justify-center overflow-hidden">
            <label className="flex items-center justify-between w-full p-6 hover:bg-white/5 transition-colors group border-b border-white/5 cursor-pointer">
               <div className="flex items-center gap-4 flex-1">
                 <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-black transition-colors shrink-0">
                   <CalendarIcon className="w-5 h-5" />
                 </div>
                 <div className="flex flex-col items-start flex-1">
                   <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Date Set</span>
                   <input 
                      type="date"
                      value={date}
                      onChange={e => setDate(e.target.value)}
                      className="w-full bg-transparent border-none outline-none text-sm font-bold text-white/80 uppercase tracking-tight mt-0.5 cursor-pointer focus:text-white"
                      style={{ colorScheme: 'dark' }}
                   />
                 </div>
               </div>
               <ChevronRight className="w-5 h-5 text-white/20 shrink-0" />
            </label>
            <label className="flex items-center justify-between w-full p-6 hover:bg-white/5 transition-colors group border-b border-white/5 cursor-pointer">
               <div className="flex items-center gap-4 flex-1">
                 <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors shrink-0">
                   <Clock className="w-5 h-5" />
                 </div>
                 <div className="flex flex-col items-start flex-1">
                   <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Time Set</span>
                   <input 
                      type="time"
                      value={time}
                      onChange={e => setTime(e.target.value)}
                      className="w-full bg-transparent border-none outline-none text-sm font-bold text-white/80 uppercase tracking-tight mt-0.5 cursor-pointer focus:text-white"
                      style={{ colorScheme: 'dark' }}
                   />
                 </div>
               </div>
               <ChevronRight className="w-5 h-5 text-white/20 shrink-0" />
            </label>
            <label className="flex items-center justify-between w-full p-6 hover:bg-white/5 transition-colors group cursor-pointer">
               <div className="flex items-center gap-4 flex-1">
                 <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors shrink-0">
                   <MapPin className="w-5 h-5" />
                 </div>
                 <div className="flex flex-col items-start flex-1 min-w-0">
                   <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Location</span>
                   <input 
                      type="text"
                      value={location}
                      onChange={e => setLocation(e.target.value)}
                      placeholder="ADD LOCATION..."
                      className="w-full bg-transparent border-none outline-none text-sm font-bold text-white uppercase tracking-tight mt-0.5 placeholder:text-white/20"
                   />
                 </div>
               </div>
               <ChevronRight className="w-5 h-5 text-white/20 shrink-0" />
            </label>
          </div>
        </div>

        {/* Tags Section */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-3xl p-6 flex flex-col gap-4">
           <div className="flex items-center gap-2 text-white/40 mb-1">
             <TagIcon className="w-4 h-4" />
             <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Taxonomy Tags</span>
           </div>
           <div className="flex flex-wrap gap-2 items-center">
             {tags.map(tag => (
               <span key={tag} className="px-3 py-1.5 rounded-lg bg-black flex items-center gap-2 border border-white/10 shrink-0">
                 <span className="text-xs font-mono font-bold text-white uppercase">{tag}</span>
                 <button onClick={() => removeTag(tag)} className="text-white/40 hover:text-orange-500 focus:outline-none transition-colors">
                   <X className="w-3 h-3" />
                 </button>
               </span>
             ))}
             <input 
               type="text" 
               value={newTag}
               onChange={e => setNewTag(e.target.value)}
               onKeyDown={handleAddTag}
               placeholder="ADD TAG + ENTER"
               className="bg-transparent border-none outline-none text-[10px] font-mono font-bold text-white placeholder:text-white/20 uppercase tracking-widest flex-1 min-w-[120px] py-2 ml-2"
             />
           </div>
        </div>

      </div>
    </motion.div>
  );
}
