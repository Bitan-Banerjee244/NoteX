import React, { useEffect, useState } from "react";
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
import { Loader2, Pencil, Plus } from "lucide-react";
import { useNotes } from "@/store/store";
import api from "@/config/axios.config";
import toast from "react-hot-toast";

function UpdateNote({ updateNote, setUpdateNote }) {
  const selectedNote = useNotes((state) => state.selectedNote);
  const updateNoteInStore = useNotes((state) => state.updateNoteInStore);
  const clearSelectedNote = useNotes((state) => state.clearSelectedNote);

  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [task, setTask] = useState("");
  const [status, setStatus] = useState("pending");

  useEffect(() => {
    if (selectedNote) {
      setTitle(selectedNote.title || "");
      setTask(selectedNote.task || "");
      setStatus(selectedNote.status || "pending");
    }
  }, [selectedNote]);

  const handleUpdateNote = async (e) => {
    e.preventDefault();

    if (!selectedNote?.id) return;

    try {
      setLoading(true);

      const response = await api.put(`/api/v1/updatetask/${selectedNote?.id}`, {
        title,
        task,
        status,
      });

      const updatedNote = response.data.task || {
        ...selectedNote,
        title,
        task,
        status,
      };

      updateNoteInStore(updatedNote);
      toast.success("Note updated successfully!");
      setUpdateNote(false);
      clearSelectedNote();
    } catch (error) {
      console.error(
        "Error updating note:",
        error.response?.data || error.message,
      );
      toast.error(error.response?.data?.message || "Failed to update note.");
    } finally {
      setLoading(false);
    }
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

        <form className="space-y-5 mt-4" onSubmit={handleUpdateNote}>
          <div className="space-y-2 flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-300">
              Note Title
            </label>

            <Input
              defaultValue={title}
              placeholder="Enter note title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600 focus-visible:ring-blue-500"
            />
          </div>

          <div className="space-y-2 flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-300">
              Description
            </label>

            <Textarea
              defaultValue={task}
              placeholder="Write something about your note..."
              rows={5}
              value={task}
              onChange={(e) => setTask(e.target.value)}
              className="w-full h-37.5 overflow-y-scroll line-clamp-3 hide-scrollbar bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600 resize-none focus-visible:ring-blue-500"
            />
          </div>

          <div className="space-y-2 flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-300">Status</label>

            <select
              defaultValue={status}
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full h-10 rounded-md border border-zinc-800 bg-zinc-900 px-3 text-sm text-white outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="pending">Pending</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="submit"
              className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/20"
            >
              {loading ? (
                <span className="flex items-center">
                  <Loader2 size={17} className="mr-2 animate-spin" />
                  Updating...
                </span>
              ) : (
                <span className="flex items-center">
                  <Plus size={17} className="mr-2" />
                  Update Note
                </span>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default UpdateNote;
