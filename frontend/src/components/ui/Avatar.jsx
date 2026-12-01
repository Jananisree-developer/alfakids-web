import React from 'react';

export function Avatar({ src, alt = "User Avatar", size = "md", className = "" }) {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-14 h-14",
    xl: "w-20 h-20"
  };

  return (
    <img 
      src={src || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"} 
      alt={alt}
      className={`${sizes[size]} rounded-full object-cover border-2 border-white shadow-sm ${className}`} 
    />
  );
}

export default Avatar;
