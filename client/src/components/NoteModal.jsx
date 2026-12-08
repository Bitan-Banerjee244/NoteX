import React from "react";
import { Plus, X, FileText } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

function NoteModal({ createNote,setCreateNote }) {
  return (
    <Dialog open={createNote} onOpenChange={() => setCreateNote(false)}>
      <DialogContent className="sm:max-w-125 bg-[#0c0c0c] border border-zinc-800 text-white p-6 rounded-2xl">
        {/* Header */}
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-11 w-11 rounded-xl bg-linear-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/20 flex items-center justify-center">
              <FileText size={21} className="text-blue-400" />
            </div>

            <div>
              <DialogTitle className="text-xl font-bold text-white">
                Create New Note
              </DialogTitle>

              <DialogDescription className="text-zinc-500 text-sm mt-1">
                Add a new note to organize your thoughts.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Form UI */}
        <div className="space-y-5 mt-4">
          {/* Title */}
          <div className="space-y-2">
            <Label className="text-sm text-zinc-300">Note Title</Label>

            <Input
              placeholder="Enter your note title..."
              className="h-11 bg-zinc-900/70 border-zinc-800 text-white placeholder:text-zinc-600 rounded-xl focus-visible:ring-blue-500"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label className="text-sm text-zinc-300">Description</Label>

            <Textarea
              placeholder="Write something about your note..."
              rows={5}
              className="resize-none bg-zinc-900/70 border-zinc-800 text-white placeholder:text-zinc-600 rounded-xl focus-visible:ring-blue-500"
            />
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label className="text-sm text-zinc-300">Status</Label>

            <select
              defaultValue="pending"
              className="w-full h-11 rounded-xl border border-zinc-800 bg-zinc-900/70 px-3 text-sm text-white outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="pending">Pending</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 mt-7">
          <Button
            variant="outline"
            className="h-10 rounded-xl border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white"
          >
            Cancel
          </Button>

          <Button className="h-10 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/10">
            <Plus size={17} className="mr-2" />
            Create Note
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default NoteModal;
