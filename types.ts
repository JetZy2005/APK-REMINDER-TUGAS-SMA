
export interface User {
  fullName: string;
  nisn: string;
  password?: string; // Optional because we don't store it in the session
  email?: string;    // For Google Users or Password Recovery
  photoUrl?: string; // For displaying Google Avatar
}

export enum Priority {
  Rendah = 'R',
  Sedang = 'S',
  Tinggi = 'T',
}

export enum Status {
  BelumSelesai = 'Belum Selesai',
  Selesai = 'Selesai',
}

export interface Task {
  id: string;
  title: string;
  subject: string;
  description: string;
  dueDate: string;
  dueTime: string;
  priority: Priority;
  status: Status;
  reminderOffset?: number; // Minutes before due time to remind. -1 means no reminder.
  isReminded?: boolean; // To track if the alarm has already rung
}
