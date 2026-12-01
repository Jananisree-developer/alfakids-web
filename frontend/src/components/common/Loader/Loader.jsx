import React from 'react';

export function Loader() {
  return (
    <div className="flex items-center justify-center p-4">
      <div className="w-8 h-8 border-4 border-[#5B5FEF] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default Loader;
