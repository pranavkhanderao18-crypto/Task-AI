import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Task {
  id: string;
  title: string;
  time: string;
  completed: boolean;
}

export interface Note {
  id: string;
  date: string;
  title: string;
  content: string;
}

export interface Event {
  id: string;
  title: string;
  date: string; // ISO or date string
  time?: string;
  location?: string;
}

interface GlobalState {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
  events: Event[];
  setEvents: React.Dispatch<React.SetStateAction<Event[]>>;
  isAiModalOpen: boolean;
  setIsAiModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const DEFAULT_TASKS: Task[] = [
  { id: '1', title: 'Review Q3 presentation', time: '09:00 AM', completed: true },
  { id: '2', title: 'Draft weekly update email', time: '14:00 PM', completed: false },
  { id: '3', title: 'Call with design team', time: '16:30 PM', completed: false },
];

const DEFAULT_NOTES: Note[] = [
  {
    id: '1',
    date: 'OCT 24',
    title: 'App Ideas',
    content: 'A simple habit tracker with a very minimal interface focusing only on the current day...\n\n- No calendar view\n- Only today\'s tasks\n- Fluid animations and micro-interactions\n\nMust prioritize the mobile experience first and foremost.'
  },
  {
    id: '2',
    date: 'OCT 22',
    title: 'Meeting Notes',
    content: '- Discuss Q4 goals\n- Review marketing budget\n- Hire new frontend eng\n\nAction items:\n- Send the updated deck by Friday.\n- Schedule follow-up with Sarah.'
  }
];

const GlobalStateContext = createContext<GlobalState | undefined>(undefined);

export function GlobalStateProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(DEFAULT_TASKS);
  const [notes, setNotes] = useState<Note[]>(DEFAULT_NOTES);
  const [events, setEvents] = useState<Event[]>([]);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  return (
    <GlobalStateContext.Provider value={{ tasks, setTasks, notes, setNotes, events, setEvents, isAiModalOpen, setIsAiModalOpen }}>
      {children}
    </GlobalStateContext.Provider>
  );
}

export function useGlobalState() {
  const context = useContext(GlobalStateContext);
  if (!context) {
    throw new Error('useGlobalState must be used within a GlobalStateProvider');
  }
  return context;
}
