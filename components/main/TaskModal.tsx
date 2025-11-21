
import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import type { Task } from '../../types';
import { Priority, Status } from '../../types';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  task: Task | null;
}

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, onSave, task }) => {
  const [formData, setFormData] = useState<Omit<Task, 'id' | 'status' | 'isReminded'>>({
    title: '',
    subject: '',
    description: '',
    dueDate: '',
    dueTime: '',
    priority: Priority.Sedang,
    reminderOffset: 60, // Default 1 hour
  });

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        subject: task.subject,
        description: task.description,
        dueDate: task.dueDate,
        dueTime: task.dueTime,
        priority: task.priority,
        reminderOffset: task.reminderOffset !== undefined ? task.reminderOffset : 60,
      });
    } else {
      setFormData({
        title: '',
        subject: '',
        description: '',
        dueDate: new Date().toISOString().split('T')[0],
        dueTime: '23:59',
        priority: Priority.Sedang,
        reminderOffset: 60,
      });
    }
  }, [task, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const taskToSave: Task = {
      id: task?.id || new Date().toISOString(),
      status: task?.status || Status.BelumSelesai,
      isReminded: task?.isReminded || false,
      ...formData,
      reminderOffset: Number(formData.reminderOffset) // Ensure number
    };
    
    // If time or reminder changed, reset the reminded flag so the alarm works again for updates
    if (task) {
       const oldTime = task.dueDate + task.dueTime + task.reminderOffset;
       const newTime = taskToSave.dueDate + taskToSave.dueTime + taskToSave.reminderOffset;
       if (oldTime !== newTime) {
           taskToSave.isReminded = false;
       }
    }

    onSave(taskToSave);
  };
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={task ? 'Edit Tugas' : 'Tugas Baru'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="title"
          name="title"
          label="Judul Tugas"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <Input
          id="subject"
          name="subject"
          label="Mata Pelajaran"
          value={formData.subject}
          onChange={handleChange}
          required
        />
        <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-700">
                Deskripsi
            </label>
            <textarea
                id="description"
                name="description"
                rows={4}
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                value={formData.description}
                onChange={handleChange}
            />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input
            id="dueDate"
            name="dueDate"
            label="Tanggal Tenggat"
            type="date"
            value={formData.dueDate}
            onChange={handleChange}
            required
          />
          <Input
            id="dueTime"
            name="dueTime"
            label="Waktu Tenggat"
            type="time"
            value={formData.dueTime}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
            <Select
            id="priority"
            name="priority"
            label="Prioritas"
            value={formData.priority}
            onChange={handleChange}
            >
            <option value={Priority.Rendah}>Rendah</option>
            <option value={Priority.Sedang}>Sedang</option>
            <option value={Priority.Tinggi}>Tinggi</option>
            </Select>

            <Select
            id="reminderOffset"
            name="reminderOffset"
            label="Alarm / Ingatkan"
            value={formData.reminderOffset}
            onChange={handleChange}
            >
             <option value="-1">Tanpa Alarm</option>
             <option value="0">Saat Tenggat</option>
             <option value="15">15 Menit Sebelumnya</option>
             <option value="30">30 Menit Sebelumnya</option>
             <option value="60">1 Jam Sebelumnya</option>
             <option value="1440">1 Hari Sebelumnya</option>
            </Select>
        </div>

        <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="secondary" onClick={onClose}>Batal</Button>
            <Button type="submit" variant="primary">Simpan</Button>
        </div>
      </form>
    </Modal>
  );
};

export default TaskModal;
