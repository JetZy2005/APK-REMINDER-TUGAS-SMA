
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import type { User, Task } from '../../types';
import { Status } from '../../types';
import { getTasks, saveTasks, deleteTask, checkAndCreateDummyTasks } from '../../services/taskService';
import Navbar from './Navbar';
import TaskList from './TaskList';
import TaskModal from './TaskModal';
import Controls from './Controls';
import QuoteCard from './QuoteCard';
import toast from 'react-hot-toast';

interface MainAppProps {
  user: User;
  onLogout: () => void;
}

const MainApp: React.FC<MainAppProps> = ({ user, onLogout }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('asc');

  // Audio ref
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize Audio
  useEffect(() => {
    const audio = new Audio("https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3"); 
    audio.volume = 1.0;
    audioRef.current = audio;
  }, []);

  const fetchTasks = useCallback(() => {
    checkAndCreateDummyTasks(user.nisn);
    setTasks(getTasks(user.nisn));
  }, [user.nisn]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);
  
  // Alarm and Notification System
  useEffect(() => {
    if ('Notification' in window && Notification.permission !== 'denied') {
      Notification.requestPermission();
    }
    
    const checkAlarms = () => {
      const now = new Date();
      let updated = false;
      const currentTasks = [...tasks]; 
      let hasUpdates = false;

      currentTasks.forEach(task => {
        if (task.status === Status.BelumSelesai && !task.isReminded && task.reminderOffset !== undefined && task.reminderOffset !== -1) {
          const dueDate = new Date(`${task.dueDate}T${task.dueTime}`);
          const triggerTime = new Date(dueDate.getTime() - (task.reminderOffset * 60000));

          if (now >= triggerTime) {
             if (audioRef.current) {
                 audioRef.current.currentTime = 0;
                 audioRef.current.play().catch(e => console.log("Audio play failed (interaction needed first):", e));
             }

             if (Notification.permission === 'granted') {
                new Notification(`Pengingat Tugas: ${task.title}`, {
                  body: `Tugas ini tenggat dalam ${task.reminderOffset === 0 ? 'sekarang' : task.reminderOffset + ' menit'} (${task.dueTime}).`,
                  icon: '/vite.svg',
                  requireInteraction: true
                });
             } else {
                 toast(`🔔 PENGINGAT: ${task.title}`, { 
                    duration: 6000,
                    style: { border: '2px solid #3b82f6' }
                 });
             }
             
             task.isReminded = true;
             hasUpdates = true;
          }
        }
      });

      if (hasUpdates) {
          setTasks(currentTasks);
          saveTasks(user.nisn, currentTasks);
      }
    };

    const intervalId = setInterval(checkAlarms, 30000);
    return () => clearInterval(intervalId);
  }, [tasks, user.nisn]);

  const handleSaveTask = (task: Task) => {
    const updatedTasks = [...tasks];
    const existingIndex = updatedTasks.findIndex(t => t.id === task.id);

    if (existingIndex > -1) {
      updatedTasks[existingIndex] = task;
    } else {
      updatedTasks.push(task);
    }
    saveTasks(user.nisn, updatedTasks);
    setTasks(updatedTasks);
    toast.success(`Tugas "${task.title}" berhasil disimpan!`);
    closeModal();
  };

  const handleDeleteTask = (taskId: string) => {
    deleteTask(user.nisn, taskId);
    fetchTasks();
    toast.success('Tugas berhasil dihapus.');
  };
  
  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };
  
  const openNewTaskModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };
  
  const filteredAndSortedTasks = useMemo(() => {
    return tasks
      .filter(task => {
        const matchesSearch = 
          task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          task.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
          task.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = 
          statusFilter === 'All' || task.status === statusFilter;
        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        const dateA = new Date(`${a.dueDate}T${a.dueTime}`).getTime();
        const dateB = new Date(`${b.dueDate}T${b.dueTime}`).getTime();
        return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
      });
  }, [tasks, searchTerm, statusFilter, sortOrder]);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 relative overflow-hidden">
       {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-200/30 blur-[100px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-200/30 blur-[100px]"></div>
          <div className="absolute top-[40%] left-[60%] w-[20%] h-[20%] rounded-full bg-indigo-200/20 blur-[80px]"></div>
      </div>

      <Navbar
        user={user}
        onLogout={onLogout}
      />
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8 relative z-10">
        <QuoteCard />
        <Controls
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
            onNewTaskClick={openNewTaskModal}
            tasks={tasks}
            nisn={user.nisn}
            refreshTasks={fetchTasks}
        />
        <TaskList
            tasks={filteredAndSortedTasks}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
            onStatusChange={(task, newStatus) => handleSaveTask({...task, status: newStatus})}
        />
      </main>
      {isModalOpen && (
        <TaskModal
          isOpen={isModalOpen}
          onClose={closeModal}
          onSave={handleSaveTask}
          task={editingTask}
        />
      )}
    </div>
  );
};

export default MainApp;
