
import React from "react";
import { FileText } from "lucide-react";

function Loading() {
  return (
    <div className="min-h-screen bg-[#080808] text-white flex items-center justify-center relative overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-150px] left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-150px] right-[-100px] w-[300px] h-[300px] bg-blue-500/10 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-7">

        <div className="flex items-center gap-2">
          <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
            <FileText size={23} className="text-cyan-400" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            Note<span className="text-cyan-400">X</span>
          </h1>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="w-14 h-14 border-[3px] border-zinc-800 rounded-full" />

          <div className="absolute w-14 h-14 border-[3px] border-transparent border-t-cyan-400 rounded-full animate-spin" />
        </div>

        <div className="text-center space-y-2">
          <h2 className="text-lg font-semibold text-zinc-200">
            Getting things ready...
          </h2>

          <p className="text-sm text-zinc-500">
            Preparing your workspace. Please wait.
          </p>
        </div>

        <div className="w-40 h-1 bg-zinc-800 rounded-full overflow-hidden">
          <div className="h-full w-1/2 bg-cyan-400 rounded-full animate-[loading_1.5s_ease-in-out_infinite]" />
        </div>

        <p className="text-xs text-zinc-600 tracking-widest uppercase">
          Your notes, your space.
        </p>

      </div>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>

    </div>
  );
}

export default Loading;
