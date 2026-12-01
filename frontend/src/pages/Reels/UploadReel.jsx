import React, { useState } from 'react';

export function UploadReel({ onUpload, onClose }) {
  const [title, setTitle] = useState('');

  return (
    <div className="p-6 space-y-4 bg-white rounded-3xl border border-slate-100 shadow-sm">
      <h2 className="text-xl font-bold text-slate-800">Upload Creative Reel</h2>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Reel Caption" className="w-full p-3 border border-slate-200 rounded-2xl text-xs font-semibold" />
      <button onClick={() => { if (onUpload) onUpload({ title }); if (onClose) onClose(); }} className="w-full bg-[#5B5FEF] hover:bg-indigo-600 text-white py-3.5 rounded-2xl font-extrabold text-xs shadow-md transition-all">
        Post Reel
      </button>
    </div>
  );
}

export default UploadReel;
