import React from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Pencil } from "lucide-react";

function UpdateNote({ updateNote, setUpdateNote }) {
  const note = {
    title: "",
    description: "",
    status: "pending",
  };

  return (
    <Dialog open={updateNote} onOpenChange={() => setUpdateNote(false)}>
      <DialogContent className="bg-[#111111] border-zinc-800 text-white sm:max-w-125">
        <DialogHeader className="flex flex-row items-center gap-4">
          <div className="h-11 w-11 shrink-0 rounded-xl bg-blue-500/10 flex items-center justify-center">
            <Pencil className="text-blue-400" size={20} />
          </div>

          <div className="flex flex-col gap-1">
            <DialogTitle className="text-xl font-bold">Update Note</DialogTitle>

            <DialogDescription className="text-zinc-500">
              Make changes to your note and keep everything organized.
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="space-y-5 mt-4">
          <div className="space-y-2 flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-300">
              Note Title
            </label>

            <Input
              defaultValue={note.title}
              placeholder="Enter note title"
              className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600 focus-visible:ring-blue-500"
            />
          </div>

          <div className="space-y-2 flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-300">
              Description
            </label>

            <Textarea
              defaultValue={note.description}
              placeholder="Write something about your note..."
              rows={5}
              className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600 resize-none focus-visible:ring-blue-500"
            />
          </div>

          <div className="space-y-2 flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-300">Status</label>

            <select
              defaultValue={note.status}
              className="w-full h-10 rounded-md border border-zinc-800 bg-zinc-900 px-3 text-sm text-white outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="pending">Pending</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              className="border-zinc-700 bg-transparent text-zinc-300 hover:bg-zinc-800"
            >
              Cancel
            </Button>

            <Button className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/20">
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default UpdateNote;
