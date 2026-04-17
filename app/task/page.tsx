import React, { ChangeEvent, FormEvent, HtmlHTMLAttributes, MouseEventHandler, useState } from 'react';

interface TaskFormProp {
    selectedNode: any,
    onSave:  (e: FormEvent) => void
}



export default function TaskForm({ selectedNode, onSave }:TaskFormProp) {
  // State untuk menyimpan semua input user
  const [config, setConfig] = useState({
    label: selectedNode?.data?.label || '',
    type: 'http_call', // default type
    // Config khusus tiap tipe
    http_url: '',
    http_method: 'POST',
    delay_seconds: 0,
    script_code: '',
    condition_logic: '',
    // Logika Percobaan Ulang (Requirement A)
    max_retries: 3,
    backoff_ms: 1000,
    timeout_seconds: 30
  });

  const handleChange = ( e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setConfig(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="p-4 bg-white h-full overflow-y-auto border-l shadow-xl">
      <h3 className="text-lg font-bold border-b pb-2 mb-4 text-gray-800">⚙️ Konfigurasi Tugas</h3>

      <div className="space-y-4">
        {/* 1. Nama Label */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Nama Langkah</label>
          <input 
            name="label" value={config.label} onChange={handleChange}
            type="text" className="mt-1 w-full p-2 border rounded-md focus:ring-blue-500" 
            placeholder="Contoh: Kirim WA ke Admin"
          />
        </div>

        {/* 2. Pilih Tipe (Requirement A) */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Tipe Tugas</label>
          <select 
            name="type" value={config.type} onChange={() => handleChange}
            className="mt-1 w-full p-2 border rounded-md bg-gray-50"
          >
            <option value="http_call">🌐 HTTP Call (API)</option>
            <option value="delay">⏳ Delay / Wait</option>
            <option value="script">💻 Script Execution</option>
            <option value="conditional">分岐 Conditional Branch</option>
          </select>
        </div>

        <hr />

        {/* 3. Input Dinamis Berdasarkan Tipe */}
        {config.type === 'http_call' && (
          <div className="space-y-2 p-3 bg-blue-50 rounded-lg">
            <label className="text-xs font-bold text-blue-700 uppercase">HTTP Settings</label>
            <input name="http_url" onChange={handleChange} type="text" placeholder="https://api.wa.me/send" className="w-full p-2 border rounded" />
            <select name="http_method" onChange={() =>handleChange} className="w-full p-2 border rounded">
              <option>POST</option>
              <option>GET</option>
              <option>PUT</option>
            </select>
          </div>
        )}

        {config.type === 'delay' && (
          <div className="space-y-2 p-3 bg-yellow-50 rounded-lg">
            <label className="text-xs font-bold text-yellow-700 uppercase">Wait Duration</label>
            <input name="delay_seconds" onChange={handleChange} type="number" placeholder="Detik" className="w-full p-2 border rounded" />
          </div>
        )}

        {config.type === 'script' && (
          <div className="space-y-2 p-3 bg-gray-100 rounded-lg">
            <label className="text-xs font-bold text-gray-700 uppercase">JavaScript Code</label>
            <textarea name="script_code" onChange={()=> handleChange}  className="w-full p-2 border rounded font-mono text-sm" placeholder="return data.price * 1.1;"></textarea>
          </div>
        )}

        {config.type === 'conditional' && (
          <div className="space-y-2 p-3 bg-purple-50 rounded-lg">
            <label className="text-xs font-bold text-purple-700 uppercase">Logical Condition</label>
            <input name="condition_logic" onChange={handleChange} type="text" placeholder="total_sales > 100000" className="w-full p-2 border rounded" />
          </div>
        )}

        <hr />

        {/* 4. Retry Logic & Timeout (Requirement A - Bagian Teknis) */}
        <div className="bg-red-50 p-3 rounded-lg border border-red-100">
          <label className="text-xs font-bold text-red-700 uppercase block mb-2">🛡️ Resilience Settings</label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-gray-500 uppercase">Max Retries</label>
              <input name="max_retries" value={config.max_retries} onChange={handleChange} type="number" className="w-full p-1 border rounded" />
            </div>
            <div>
              <label className="text-[10px] text-gray-500 uppercase">Backoff (ms)</label>
              <input name="backoff_ms" value={config.backoff_ms} onChange={handleChange} type="number" className="w-full p-1 border rounded" />
            </div>
          </div>
          <div className="mt-2">
            <label className="text-[10px] text-gray-500 uppercase">Global Timeout (s)</label>
            <input name="timeout_seconds" value={config.timeout_seconds} onChange={handleChange} type="number" className="w-full p-1 border rounded" />
          </div>
        </div>

        {/* 5. Submit Button */}
        <button 
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg transition-all"
        >
          💾 Simpan Konfigurasi
        </button>
      </div>
    </div>
  );
}