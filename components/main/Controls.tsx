import React, { useRef } from 'react';
import toast from 'react-hot-toast';
import { exportTasksToDocx, importTasksFromDocx } from '../../services/docxService';
import type { Task } from '../../types';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import { PlusIcon, UploadIcon, DownloadIcon } from '../ui/Icons';
import { saveTasks } from '../../services/taskService';

interface ControlsProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  statusFilter: string;
  setStatusFilter: (filter: string) => void;
  sortOrder: string;
  setSortOrder: (order: string) => void;
  onNewTaskClick: () => void;
  tasks: Task[];
  nisn: string;
  refreshTasks: () => void;
}

const Controls: React.FC<ControlsProps> = ({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  sortOrder,
  setSortOrder,
  onNewTaskClick,
  tasks,
  nisn,
  refreshTasks
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleExport = () => {
        if (tasks.length === 0) {
            toast.error('Tidak ada tugas untuk diekspor.');
            return;
        }
        try {
            exportTasksToDocx(tasks);
            toast.success('Tugas berhasil diekspor!');
        } catch (error) {
            console.error("Export failed:", error);
            toast.error('Gagal mengekspor tugas.');
        }
    };

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!file.name.endsWith('.docx')) {
            toast.error('Hanya file .docx yang didukung.');
            return;
        }

        const toastId = toast.loading('Mengimpor tugas...');
        try {
            const newTasks = await importTasksFromDocx(file);
            if (newTasks.length > 0) {
                const updatedTasks = [...tasks, ...newTasks];
                saveTasks(nisn, updatedTasks);
                refreshTasks();
                toast.success(`${newTasks.length} tugas berhasil diimpor!`, { id: toastId });
            } else {
                toast.error('Tidak ada tugas yang valid ditemukan dalam file.', { id: toastId });
            }
        } catch (error) {
            console.error("Import failed:", error);
            const errorMessage = error instanceof Error ? error.message : 'Format file tidak valid atau rusak.';
            toast.error(errorMessage, { id: toastId });
        } finally {
            // Reset file input
            if(fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };


  return (
    <div className="mb-6 p-4 bg-white rounded-lg shadow-md">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
        <Input
          id="search"
          type="text"
          placeholder="Cari judul, mapel..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          containerClassName="w-full"
        />
        <Select
          id="statusFilter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">Semua Status</option>
          <option value="Belum Selesai">Belum Selesai</option>
          <option value="Selesai">Selesai</option>
        </Select>
        <Select
          id="sortOrder"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="asc">Tenggat Terdekat</option>
          <option value="desc">Tenggat Terjauh</option>
        </Select>
      </div>
      <div className="flex flex-wrap gap-2 justify-between items-center">
        <Button onClick={onNewTaskClick} variant="primary">
            <PlusIcon className="w-5 h-5 mr-2"/>
            Tugas Baru
        </Button>
        <div className="flex flex-wrap gap-2">
            <Button onClick={handleImportClick} variant="secondary">
                <UploadIcon className="w-5 h-5 mr-2"/>
                Impor (.docx)
            </Button>
            <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden"
                accept=".docx"
                onChange={handleFileChange}
            />
            <Button onClick={handleExport} variant="secondary">
                <DownloadIcon className="w-5 h-5 mr-2"/>
                Ekspor (.docx)
            </Button>
        </div>
      </div>
    </div>
  );
};

export default Controls;
