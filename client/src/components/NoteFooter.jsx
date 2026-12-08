import React from "react";

function NoteFooter() {
  return (
    <div className="mt-10 pt-6 border-t border-zinc-800/70 flex flex-col sm:flex-row items-center justify-between gap-3">
      <p className="text-xs text-zinc-600">
        Your thoughts, organized in one place.
      </p>

      <div className="flex items-center gap-2 text-xs text-zinc-600">
        <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
        NoteX Workspace
      </div>
    </div>
  );
}

export default React.memo(NoteFooter);
