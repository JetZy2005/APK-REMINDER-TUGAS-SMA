
import { LS_TASKS_KEY_PREFIX } from '../constants';
import type { Task } from '../types';
import { Priority, Status } from '../types';

const getTasksKey = (nisn: string): string => `${LS_TASKS_KEY_PREFIX}${nisn}`;

// Get all tasks for a specific user
export const getTasks = (nisn: string): Task[] => {
  const tasksJson = localStorage.getItem(getTasksKey(nisn));
  return tasksJson ? JSON.parse(tasksJson) : [];
};

// Save all tasks for a specific user
export const saveTasks = (nisn: string, tasks: Task[]): void => {
  localStorage.setItem(getTasksKey(nisn), JSON.stringify(tasks));
};

// Delete a single task
export const deleteTask = (nisn: string, taskId: string): void => {
  const tasks = getTasks(nisn);
  const updatedTasks = tasks.filter(task => task.id !== taskId);
  saveTasks(nisn, updatedTasks);
};

// Create dummy tasks for a new user if they don't have any
export const checkAndCreateDummyTasks = (nisn: string): void => {
    const key = getTasksKey(nisn);
    if (!localStorage.getItem(key)) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const nextWeek = new Date(today);
        nextWeek.setDate(nextWeek.getDate() + 7);

        const dummyTasks: Task[] = [
            {
                id: 'dummy-1',
                title: 'Rangkuman Sejarah Bab 5',
                subject: 'Sejarah Indonesia',
                description: 'Membuat rangkuman dari buku paket halaman 120-135. Tulis tangan di kertas folio.',
                dueDate: tomorrow.toISOString().split('T')[0],
                dueTime: '15:00',
                priority: Priority.Tinggi,
                status: Status.BelumSelesai,
                reminderOffset: 60, // 1 Hour
                isReminded: false
            },
            {
                id: 'dummy-2',
                title: 'Latihan Soal Matematika',
                subject: 'Matematika Wajib',
                description: 'Kerjakan soal Latihan Ulangan Bab 2, nomor 1-10.',
                dueDate: nextWeek.toISOString().split('T')[0],
                dueTime: '23:59',
                priority: Priority.Sedang,
                status: Status.BelumSelesai,
                reminderOffset: 1440, // 1 Day
                isReminded: false
            },
            {
                id: 'dummy-3',
                title: 'Presentasi Biologi',
                subject: 'Biologi',
                description: 'Menyiapkan materi dan slide untuk presentasi kelompok tentang sistem pernapasan.',
                dueDate: today.toISOString().split('T')[0],
                dueTime: '09:00',
                priority: Priority.Rendah,
                status: Status.Selesai,
                reminderOffset: 15, 
                isReminded: true
            },
        ];
        saveTasks(nisn, dummyTasks);
    }
};
