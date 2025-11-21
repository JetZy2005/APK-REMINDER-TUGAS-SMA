
import React from 'react';
import type { Task, Status } from '../../types';
import { Priority } from '../../types';
import { EditIcon, TrashIcon, CalendarIcon, ClockIcon, CalendarPlusIcon, BellIcon } from '../ui/Icons';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onStatusChange: (task: Task, newStatus: Status) => void;
}

const priorityStyles = {
  [Priority.Tinggi]: 'bg-red-100 text-red-800 border-red-500',
  [Priority.Sedang]: 'bg-yellow-100 text-yellow-800 border-yellow-500',
  [Priority.Rendah]: 'bg-green-100 text-green-800 border-green-500',
};

const TaskItem: React.FC<TaskItemProps> = ({ task, onEdit, onDelete, onStatusChange }) => {
  const isOverdue = new Date(`${task.dueDate}T${task.dueTime}`) < new Date() && task.status === 'Belum Selesai';
  
  const handleStatusToggle = () => {
    const newStatus = task.status === 'Selesai' ? 'Belum Selesai' : 'Selesai';
    onStatusChange(task, newStatus);
  };

  const addToGoogleCalendar = () => {
    const startTime = new Date(`${task.dueDate}T${task.dueTime}`);
    const endTime = new Date(startTime.getTime() + 60 * 60 * 1000); // Default 1 hour duration

    const formatDate = (date: Date) => {
      // Format to YYYYMMDDTHHMMSSZ for Google Calendar
      return date.toISOString().replace(/-|:|\.\d\d\d/g, "");
    };

    const startStr = formatDate(startTime);
    const endStr = formatDate(endTime);
    
    const details = `${task.description}\n\nMapel: ${task.subject}\nPrioritas: ${task.priority}`;
    
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(task.title)}&dates=${startStr}/${endStr}&details=${encodeURIComponent(details)}&sf=true&output=xml`;
    
    window.open(url, '_blank');
  };

  const getReminderText = (minutes?: number) => {
      if (minutes === undefined || minutes === -1) return null;
      if (minutes === 0) return "Saat tenggat";
      if (minutes < 60) return `${minutes}m sblm`;
      if (minutes === 60) return "1 jam sblm";
      if (minutes === 1440) return "1 hari sblm";
      return `${Math.floor(minutes / 60)} jam sblm`;
  };

  return (
    <div className={`flex flex-col bg-white rounded-lg shadow-lg border-l-4 ${priorityStyles[task.priority]} transition-transform hover:scale-[1.02]`}>
      <div className="p-5 flex-grow">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-slate-800 break-words">{task.title}</h3>
          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${priorityStyles[task.priority]}`}>
             {task.priority === 'T' ? 'Tinggi' : task.priority === 'S' ? 'Sedang' : 'Rendah'}
          </span>
        </div>
        <p className="text-sm font-medium text-primary-600 mt-1">{task.subject}</p>
        <p className="text-slate-600 mt-3 text-sm h-20 overflow-y-auto">{task.description}</p>
      </div>

      <div className={`px-5 py-3 ${isOverdue ? 'bg-red-50' : 'bg-slate-50'}`}>
        <div className="flex flex-col space-y-2 text-sm text-slate-500">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1.5">
                    <CalendarIcon className="w-4 h-4" />
                    <span>{new Date(task.dueDate).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                    <ClockIcon className="w-4 h-4" />
                    <span>{task.dueTime}</span>
                </div>
            </div>
            {task.reminderOffset !== -1 && task.reminderOffset !== undefined && (
                 <div className="flex items-center space-x-1.5 text-primary-600 text-xs">
                    <BellIcon className="w-4 h-4" />
                    <span>Alarm: {getReminderText(task.reminderOffset)}</span>
                 </div>
            )}
        </div>
         {isOverdue && <p className="text-xs font-bold text-red-600 mt-2">TUGAS TELAT</p>}
      </div>

      <div className="p-5 bg-slate-100 rounded-b-lg flex justify-between items-center">
        <label htmlFor={`status-${task.id}`} className="flex items-center cursor-pointer">
          <input
            id={`status-${task.id}`}
            type="checkbox"
            checked={task.status === 'Selesai'}
            onChange={handleStatusToggle}
            className="w-5 h-5 rounded text-primary-600 bg-slate-300 border-slate-400 focus:ring-primary-500 focus:ring-2"
          />
          <span className="ml-3 text-sm font-medium text-slate-700">{task.status}</span>
        </label>
        <div className="flex space-x-2">
          <button 
            onClick={addToGoogleCalendar} 
            className="p-2 text-slate-500 hover:text-green-600 transition-colors" 
            aria-label="Jadwalkan di Google Calendar"
            title="Jadwalkan di Google Calendar"
          >
            <CalendarPlusIcon className="w-5 h-5" />
          </button>
          <button onClick={() => onEdit(task)} className="p-2 text-slate-500 hover:text-blue-600 transition-colors" aria-label="Edit tugas">
            <EditIcon className="w-5 h-5" />
          </button>
          <button onClick={() => onDelete(task.id)} className="p-2 text-slate-500 hover:text-red-600 transition-colors" aria-label="Hapus tugas">
            <TrashIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
