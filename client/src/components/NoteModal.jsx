import React, { useState } from "react";
import { Plus, FileText, Loader2 } from "lucide-react";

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
import api from "@/config/axios.config";
import toast from "react-hot-toast";
import { useNotes } from "@/store/store";

function NoteModal({ createNote, setCreateNote }) {
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("pending");
  const [task, setTask] = useState("");
  let addNote = useNotes((state) => state.addNote);

  let handleCreateNote = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let response = await api.post("/api/v1/createtask", {
        title,
        status,
        task,
      });
      console.log(response.data);
      addNote(response.data.task);
      setTitle("");
      setStatus("pending");
      setTask("");
      setCreateNote(false);
      toast.success(response.data.message || "Note created successfully!");
    } catch (error) {
      console.error("Error creating note:", error);
      toast.error(
        error.response?.data?.message || "An error occurred. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={createNote} onOpenChange={() => setCreateNote(false)}>
      <DialogContent className="sm:max-w-125 bg-[#0c0c0c] border border-zinc-800 text-white p-6 rounded-2xl">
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

        <form className="space-y-5 mt-4" onSubmit={handleCreateNote}>
          <div className="space-y-2">
            <Label className="text-sm text-zinc-300">Note Title</Label>

            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter your note title..."
              className="h-11 bg-zinc-900/70 border-zinc-800 text-white placeholder:text-zinc-600 rounded-xl focus-visible:ring-blue-500"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm text-zinc-300">Description</Label>

            <Textarea
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Write something about your note..."
              rows={5}
              className="w-full h-37.5 resize-none bg-zinc-900/70 border-zinc-800 text-white placeholder:text-zinc-600 rounded-xl focus-visible:ring-blue-500 overflow-y-scroll hide-scrollbar"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm text-zinc-300">Status</Label>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              defaultValue="pending"
              className="w-full h-11 rounded-xl border border-zinc-800 bg-zinc-900/70 px-3 text-sm text-white outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="pending">Pending</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 mt-7">
            <Button
              type="submit"
              className="h-10 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/10"
            >
              {loading ? (
                <span className="flex items-center">
                  <Loader2 size={17} className="mr-2 animate-spin" />
                  Creating...
                </span>
              ) : (
                <span className="flex items-center">
                  <Plus size={17} className="mr-2" />
                  Create Note
                </span>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default NoteModal;
