import React, { useState } from 'react';

export function CreateChallenge({ onCreate, onClose }) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onCreate) onCreate({ title, description: desc });
    if (onClose) onClose();
  };

  return (
    <div className="p-6 space-y-4 bg-white rounded-3xl border border-slate-100 shadow-sm">
      <h2 className="text-xl font-bold text-slate-800">Create New Challenge</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Challenge Title" className="w-full p-3 border border-slate-200 rounded-2xl text-xs font-semibold" />
        <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Challenge Description" className="w-full p-3 border border-slate-200 rounded-2xl text-xs font-semibold" />
        <button type="submit" className="w-full bg-[#5B5FEF] hover:bg-indigo-600 text-white py-3.5 rounded-2xl font-extrabold text-xs shadow-md transition-all">
          Publish Challenge
        </button>
      </form>
    </div>
  );
}

export default CreateChallenge;
