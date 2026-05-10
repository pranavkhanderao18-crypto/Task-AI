import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Send, Bot, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI, Type, FunctionDeclaration } from '@google/genai';
import { useGlobalState, Task, Note, Event } from '../context/GlobalState';

interface AIChatModalProps {
  onClose: () => void;
}

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isAction?: boolean;
}

export function AIChatModal({ onClose }: AIChatModalProps) {
  const { tasks, setTasks, notes, setNotes, events, setEvents } = useGlobalState();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hi! I'm your AI assistant. I can create tasks, write notes, or schedule events for you. Just ask!" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<any>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    // Initialize Gemini AI
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const createTaskFunc: FunctionDeclaration = {
      name: 'createTask',
      description: 'Create a new task with a title and optional time.',
      parameters: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: 'Task title, e.g. "Buy groceries"' },
          time: { type: Type.STRING, description: 'Time of the task, e.g., "09:00 AM" or "Anytime"' }
        },
        required: ['title']
      }
    };

    const createNoteFunc: FunctionDeclaration = {
      name: 'createNote',
      description: 'Create a new note with a title and content.',
      parameters: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: 'Note title' },
          content: { type: Type.STRING, description: 'Note content (supports markdown and newlines)' }
        },
        required: ['title', 'content']
      }
    };

    const createEventFunc: FunctionDeclaration = {
      name: 'createEvent',
      description: 'Create a calendar event with a title, date, time, and location.',
      parameters: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: 'Event title' },
          date: { type: Type.STRING, description: 'Event date, e.g., 2024-10-24' },
          time: { type: Type.STRING, description: 'Event time, e.g., 14:00' },
          location: { type: Type.STRING, description: 'Event location' }
        },
        required: ['title', 'date']
      }
    };

    chatRef.current = ai.chats.create({
      model: 'gemini-3.1-pro-preview',
      config: {
        systemInstruction: `You are a highly capable productivity assistant. Your job is to listen to the user and organize their life. If they ask you to create a task, note, or event, do so using the provided tools. ALWAYS confirm to the user what you have created in a brief, friendly message. Today's date is ${new Date().toLocaleDateString()}.`,
        tools: [{ functionDeclarations: [createTaskFunc, createNoteFunc, createEventFunc] }]
      }
    });
  }, []);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      if (!chatRef.current) throw new Error('Chat not initialized');
      
      const response = await chatRef.current.sendMessage({ message: userMessage });
      
      const functionCalls = response.functionCalls;
      let actionsTaken: string[] = [];

      if (functionCalls && functionCalls.length > 0) {
        for (const call of functionCalls) {
          if (call.name === 'createTask') {
            const { title, time } = call.args as any;
            const newTask: Task = { id: Math.random().toString(), title, time: time || 'Anytime', completed: false };
            setTasks(prev => [newTask, ...prev]);
            actionsTaken.push(`Created task: ${title}`);
          }
          else if (call.name === 'createNote') {
            const { title, content } = call.args as any;
            const newNote: Note = {
              id: Math.random().toString(),
              date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' }).toUpperCase(),
              title,
              content
            };
            setNotes(prev => [newNote, ...prev]);
            actionsTaken.push(`Created note: ${title}`);
          }
          else if (call.name === 'createEvent') {
            const { title, date, time, location } = call.args as any;
            const newEvent: Event = { id: Math.random().toString(), title, date, time, location };
            setEvents(prev => [...prev, newEvent]);
            actionsTaken.push(`Added event: ${title} for ${date}`);
          }
        }

        // Add an action summary to the chat
        if (actionsTaken.length > 0) {
           setMessages(prev => [...prev, { role: 'model', text: actionsTaken.join('\n'), isAction: true }]);
        }
        
        // Let the AI provide a conversational response based on the function result
        const followup = await chatRef.current.sendMessage({ 
          message: [{
             functionResponse: {
               name: functionCalls[0].name,
               response: { status: 'success', created: actionsTaken.length }
             }
          }]
        });
        
        if (followup.text) {
          setMessages(prev => [...prev, { role: 'model', text: followup.text }]);
        }

      } else if (response.text) {
        setMessages(prev => [...prev, { role: 'model', text: response.text }]);
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: 'Sorry, I encountered an error while processing your request.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center sm:p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        className="relative w-full max-w-lg bg-[#111] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[70vh] sm:h-[600px]"
      >
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-500 text-black flex items-center justify-center">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-black tracking-tight text-white flex items-center gap-2">AI Assistant <Sparkles className="w-3 h-3 text-orange-500" /></h2>
              <p className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Powered by Gemini</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-2xl p-4 ${msg.role === 'user' ? 'bg-orange-500 text-black rounded-br-none' : msg.isAction ? 'bg-[#1A1A1A] border border-orange-500/30 text-orange-400 font-mono text-xs shadow-[0_0_15px_rgba(249,115,22,0.1)]' : 'bg-[#222] text-white rounded-bl-none'}`}>
                {msg.isAction ? (
                  <div className="space-y-1">
                    {msg.text.split('\n').map((line, j) => (
                      <div key={j} className="flex items-center gap-2">
                         <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                         {line}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap text-sm leading-relaxed font-medium">{msg.text}</p>
                )}
              </div>
            </div>
          ))}
          {isTyping && (
             <div className="flex justify-start">
               <div className="bg-[#222] text-white rounded-2xl rounded-bl-none p-4 flex items-center gap-2">
                 <Loader2 className="w-4 h-4 animate-spin text-orange-500" />
                 <span className="text-xs uppercase tracking-widest font-bold text-white/40">Thinking...</span>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 sm:p-5 border-t border-white/10 bg-black/40">
          <div className="relative">
            <input 
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') handleSend();
              }}
              placeholder="Ask me to schedule a meeting or create a task..."
              className="w-full bg-[#222] text-white border border-white/10 rounded-full pl-5 pr-14 py-4 text-sm font-medium outline-none focus:border-orange-500 transition-colors placeholder:text-white/30"
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="absolute right-2 top-2 bottom-2 w-10 bg-orange-500 text-black flex items-center justify-center rounded-full hover:bg-orange-400 disabled:opacity-50 disabled:hover:bg-orange-500 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
