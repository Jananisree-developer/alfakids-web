import React, { useState } from 'react';
import { Search, X } from 'lucide-react';

export function SearchModal({ isOpen, onClose, onSearch }) {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md cursor-pointer" onClick={onClose} />
      
      <div className="relative bg-white rounded-3xl w-full max-w-lg p-6 space-y-4 shadow-2xl z-10">
        <div className="flex justify-between items-center">
          <h3 className="text-base font-extrabold text-slate-900">🔍 Search Challenges</h3>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full">
            <X size={16} />
          </button>
        </div>

        <div className="relative">
          <input 
            type="text"
            autoFocus
            placeholder="Search art, science, coding..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-50 border-2 border-slate-100 focus:border-[#5B5FEF] text-xs font-bold p-3.5 pl-10 rounded-2xl outline-none"
          />
          <Search className="absolute left-3.5 top-3.5 text-slate-400" size={16} />
        </div>

        <button 
          onClick={() => {
            onSearch && onSearch(query);
            onClose();
          }}
          className="w-full bg-slate-900 text-white font-black text-xs py-3 rounded-2xl hover:bg-slate-800 transition-all"
        >
          Find Challenges
        </button>
      </div>
    </div>
  );
}

export default SearchModal;
