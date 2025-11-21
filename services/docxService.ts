
import type { Task } from '../types';
import { Priority, Status } from '../types';

// These are globals from the CDN scripts in index.html
declare const docx: any;
declare const JSZip: any;


// --- EXPORT FUNCTIONALITY ---

export const exportTasksToDocx = (tasks: Task[]): void => {
  const { Document, Packer, Paragraph, Table, TableCell, TableRow, WidthType, TextRun, AlignmentType } = docx;

  const tableHeader = new TableRow({
    children: [
      'No', 'Judul', 'Mapel', 'Deskripsi', 'Tanggal', 'Waktu', 'Prioritas', 'Status'
    ].map(text => new TableCell({
      children: [new Paragraph({ 
          children: [new TextRun({ text, bold: true })],
          alignment: AlignmentType.CENTER
      })],
      width: { size: text.length > 10 ? 3000 : 1500, type: WidthType.DXA },
    })),
    tableHeader: true,
  });

  const rows = tasks.map((task, index) => {
    return new TableRow({
      children: [
        new TableCell({ children: [new Paragraph(`${index + 1}`)] }),
        new TableCell({ children: [new Paragraph(task.title)] }),
        new TableCell({ children: [new Paragraph(task.subject)] }),
        new TableCell({ children: [new Paragraph(task.description)] }),
        new TableCell({ children: [new Paragraph(task.dueDate)] }),
        new TableCell({ children: [new Paragraph(task.dueTime)] }),
        new TableCell({ children: [new Paragraph(task.priority)] }),
        new TableCell({ children: [new Paragraph(task.status)] }),
      ],
    });
  });

  const table = new Table({
    rows: [tableHeader, ...rows],
    width: {
      size: 100,
      type: WidthType.PERCENTAGE,
    },
  });

  const doc = new Document({
    sections: [{
      children: [
        new Paragraph({
            children: [new TextRun({ text: "Daftar Tugas", size: 32, bold: true })],
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 }
        }),
        table
      ],
    }],
  });

  Packer.toBlob(doc).then(blob => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'daftar-tugas.docx';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
};


// --- IMPORT FUNCTIONALITY ---

const isValidPriority = (val: string): val is Priority => {
    return Object.values(Priority).includes(val as Priority);
};
const isValidStatus = (val: string): val is Status => {
    return Object.values(Status).includes(val as Status);
}

export const importTasksFromDocx = async (file: File): Promise<Task[]> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = async (event) => {
            try {
                if (!event.target?.result) {
                    return reject(new Error("Gagal membaca file."));
                }
                const content = event.target.result as ArrayBuffer;
                const zip = await JSZip.loadAsync(content);
                const docXml = await zip.file('word/document.xml')?.async('string');

                if (!docXml) {
                    return reject(new Error("File document.xml tidak ditemukan di dalam .docx."));
                }

                const parser = new DOMParser();
                const xmlDoc = parser.parseFromString(docXml, 'text/xml');
                
                const tableRows = xmlDoc.getElementsByTagName('w:tr');
                const importedTasks: Task[] = [];
                
                // Start from 1 to skip header row
                for (let i = 1; i < tableRows.length; i++) {
                    const row = tableRows[i];
                    const cells = row.getElementsByTagName('w:tc');
                    const cellData = Array.from(cells).map(cell => {
                        const texts = cell.getElementsByTagName('w:t');
                        return Array.from(texts).map(t => t.textContent).join('');
                    });
                    
                    // Expecting 8 columns: No, Judul, Mapel, Deskripsi, Tanggal, Waktu, Prioritas, Status
                    if (cellData.length >= 8) {
                        const [, title, subject, description, dueDate, dueTime, priorityStr, statusStr] = cellData;

                        if (!title || !subject || !dueDate || !dueTime || !priorityStr || !statusStr) continue; // Skip incomplete rows

                        const priority = isValidPriority(priorityStr.trim() as Priority) ? priorityStr.trim() as Priority : Priority.Sedang;
                        const status = isValidStatus(statusStr.trim() as Status) ? statusStr.trim() as Status : Status.BelumSelesai;

                        importedTasks.push({
                            id: `imported-${new Date().toISOString()}-${i}`,
                            title: title.trim(),
                            subject: subject.trim(),
                            description: description.trim(),
                            dueDate: dueDate.trim(),
                            dueTime: dueTime.trim(),
                            priority: priority,
                            status: status,
                        });
                    }
                }
                resolve(importedTasks);
            } catch (error) {
                console.error("Error parsing DOCX:", error);
                reject(new Error("Gagal mem-parsing file .docx. Pastikan format tabel sudah benar."));
            }
        };

        reader.onerror = () => {
            reject(new Error("Terjadi kesalahan saat membaca file."));
        };

        reader.readAsArrayBuffer(file);
    });
};
