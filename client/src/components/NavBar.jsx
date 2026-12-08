import React from "react";
import { Button } from "./ui/button";
import { LogOut, UserRound } from "lucide-react";

function NavBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#090909]/90 backdrop-blur-xl">
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-19 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-linear-to-br from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-xl font-black text-white">N</span>
          </div>

          <span className="text-2xl font-extrabold tracking-tight bg-linear-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            NoteX
          </span>
        </div>

        {/* User Section */}
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <UserRound size={18} className="text-white" />
          </div>

          <span className="text-sm font-semibold hidden sm:block">Bitan</span>

          <div className="h-6 w-px bg-zinc-800 mx-1" />

          <Button
            variant="ghost"
            size="sm"
            className="text-zinc-400 hover:text-red-400 hover:bg-red-500/10"
          >
            <LogOut size={18} className="sm:mr-2" />
            <span className="hidden sm:block">Logout</span>
          </Button>
        </div>
      </nav>
    </header>
  );
}

export default React.memo(NavBar);
