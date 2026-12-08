import React from "react";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";

function TaskHeading({ setCreateNote }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          <p className="text-xs text-blue-400 font-semibold tracking-[0.2em]">
            YOUR WORKSPACE
          </p>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          My Notes
        </h1>

        <p className="text-zinc-500 mt-2 text-sm sm:text-base">
          Organize your thoughts and manage your tasks.
        </p>
      </div>

      <Button
        className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/20 rounded-xl h-11 px-5"
        onClick={() => setCreateNote(true)}
      >
        <Plus size={18} className="mr-2" />
        Create Note
      </Button>
    </div>
  );
}

export default TaskHeading;
