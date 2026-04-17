// components/WorkflowEditor.js
"use client";

import ReactFlow from 'reactflow';
import 'reactflow/dist/style.css';

const initialNodes = [
  {
    id: '1',
    type: 'input', // Tipe bawaan React Flow untuk node awal
    data: { label: 'Trigger: Order Masuk' },
    position: { x: 100, y: 5 },
    className: 'bg-green-100 border-green-500 text-green-800 font-bold p-4 rounded shadow-md',
  },
  {
    id: '2',
    data: { label: 'Tunggu 5 Menit' },
    position: { x: 100, y: 100 },
    className: 'bg-blue-100 border-blue-500 text-blue-800 p-4 rounded shadow-sm',
  },
  {
    id: '3',
    type: 'output', // Tipe bawaan untuk node akhir
    data: { label: 'Kirim WhatsApp Admin' },
    position: { x: 250, y: 200 },
    className: 'bg-purple-100 border-purple-500 text-purple-800 p-4 rounded shadow-sm',
  },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true }, 
  { id: 'e2-3', source: '2', target: '3' },
  { id: 'e3-1', source: '1', target: '3' },
];

export default function WorkflowEditor() {
  return (
    <div className="flex h-screen w-full bg-gray-50">
      {/* 1. SIDEBAR KIRI */}
      <aside className="w-64 bg-white border-r flex flex-col">
        <div className="p-4 font-bold text-xl text-blue-600 border-b">FlowForge</div>
        <nav className="flex-1 p-4 space-y-2">
          <div className="text-xs font-semibold text-gray-400 uppercase">Tenant: Toko Jhejen</div>
          <button className="w-full text-left p-2 bg-blue-50 text-blue-700 rounded">Workflows</button>
          <button className="w-full text-left p-2 hover:bg-gray-100 rounded">Execution History</button>
        </nav>
      </aside>

      {/* 2. CANVAS AREA (TENGAH) */}
      <main className="flex-1 relative">
        <header className="absolute top-0 w-full p-4 flex justify-between items-center z-10">
          <h2 className="text-lg font-medium text-gray-700">Otomasi Notifikasi Stok</h2>
          <div className="space-x-2">
            <button className="px-4 py-2 bg-green-500 text-white rounded shadow">Tambah</button>
            <button className="px-4 py-2 bg-green-500 text-white rounded shadow">Simpan & Jalankan</button>
          </div>
        </header>
        
        {/* Tempat React Flow Berada */}
        <div className="h-full w-full">
           <ReactFlow
           className='text-black'
           
           onClick={(e)=> {
            console.log(e);
            
           }}
           nodes={initialNodes} edges={initialEdges} />
        </div>
      </main>

      {/* 3. CONFIG PANEL (KANAN) */}
      <aside className="w-80 bg-white border-l p-6">
        <h3 className="font-bold mb-4">Konfigurasi Tugas</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600">Nama Tugas</label>
            <input type="text" className="w-full border p-2 rounded text-black" placeholder="Kirim WhatsApp" />
          </div>
          <div>
            <label className="block text-sm text-gray-600">URL API (HTTP Call)</label>
            <input type="text" className="w-full border p-2 rounded" placeholder="https://api.wa.me/..." />
          </div>
          <p className="text-xs text-gray-400 italic">*Setiap perubahan akan otomatis tersimpan sebagai versi baru.</p>
        </div>
      </aside>
    </div>
  );
}