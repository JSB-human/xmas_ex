"use client";

import { useEffect, useState } from "react";

// 산타가 날아가는 애니메이션
import { XmasEx1 } from "./XmasEx1";
import { XmasEx2 } from "./XmasEx2";
import { XmasEx3 } from "./XmasEx3";
import { XmasEx4 } from "./XmasEx4";

export const XmasLandingPage: React.FC = () => {
  const [selectMode, setSelectMode] = useState<number>(1);

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-[#020617] via-[#172554] to-[#1e1b4b] overflow-hidden flex flex-col items-center font-sans selection:bg-red-500/30">
      {selectMode === 1 && <XmasEx1 />}

      {selectMode === 2 && <XmasEx2 />}

      {selectMode === 3 && <XmasEx3 />}

      {selectMode === 4 && <XmasEx4 />}

      {/* Footer */}
      <footer className="absolute bottom-2 left-0 w-full z-50 text-center text-slate-400/60 text-xs py-2">
        <button
          type="button"
          className={`text-black hover:text-gray-700 transition-colors bg-amber-300 hover:bg-amber-400  p-2 rounded-md ${
            selectMode === 1 ? "bg-amber-400" : ""
          }`}
          onClick={() => setSelectMode(1)}
        >
          산타 랜딩페이지 1
        </button>
        <button
          type="button"
          className={`text-black hover:text-gray-700 transition-colors bg-amber-300 hover:bg-amber-400 p-2 rounded-md ${
            selectMode === 2 ? "bg-amber-400" : ""
          }`}
          onClick={() => setSelectMode(2)}
        >
          산타 랜딩페이지 2
        </button>

        <button
          type="button"
          className={`text-black hover:text-gray-700 transition-colors bg-amber-300 hover:bg-amber-400 p-2 rounded-md ${
            selectMode === 3 ? "bg-amber-400" : ""
          }`}
          onClick={() => setSelectMode(3)}
        >
          산타 랜딩페이지 3
        </button>

        <button
          type="button"
          className={`text-black hover:text-gray-700 transition-colors bg-amber-300 hover:bg-amber-400 p-2 rounded-md ${
            selectMode === 4 ? "bg-amber-400" : ""
          }`}
          onClick={() => setSelectMode(4)}
        >
          산타 랜딩페이지 4
        </button>
      </footer>
    </div>
  );
};
