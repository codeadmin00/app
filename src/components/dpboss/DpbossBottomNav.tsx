import React from "react";

export default function DpbossBottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#00008b] p-2 flex justify-between items-center z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.5)]">
      <button className="bg-[#00008b] text-white border-2 border-white px-2 py-1 font-bold italic text-sm md:text-base rounded-sm hover:bg-blue-800 transition-colors">
        VIP Zone
      </button>
      <button className="bg-[#00008b] text-white border-2 border-white px-2 py-1 font-bold italic text-sm md:text-base rounded-sm hover:bg-blue-800 transition-colors">
        Dpboss App
      </button>
      <button className="bg-[#00008b] text-white border-2 border-white px-2 py-1 font-bold uppercase text-sm md:text-base rounded-sm hover:bg-blue-800 transition-colors">
        REFRESH
      </button>
    </div>
  );
}
