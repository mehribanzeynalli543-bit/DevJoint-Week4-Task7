import React, { useState } from 'react';

export default function BuggyComponent() {
  const [explode, setExplode] = useState(false);

  if (explode) {
    throw new Error('Süni olaraq xəta yaradıldı!');
  }

  return (
    <div className="p-4 border rounded bg-gray-50 text-center">
      <p className="mb-2 text-sm text-gray-700">Bu komponent normal işləyir.</p>
      <button 
        onClick={() => setExplode(true)}
        className="bg-red-500 text-white px-3 py-1 rounded text-sm cursor-pointer hover:bg-red-600"
      >
        Xəta yarat (Çökdür)
      </button>
    </div>
  );
}