import React, { useEffect, useMemo, useState } from "react";

import {
  Pencil,
  CalendarDays,
  Clock,
  CircleDot,
  CheckCircle2,
  Search,
  Trash2,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useNotes, useUserStore } from "@/store/store";
import api from "@/config/axios.config";
import toast from "react-hot-toast";

const statusStyles = {
  pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  ongoing: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  completed: "bg-green-500/10 text-green-400 border-green-500/20",
};

const statusIcons = {
  pending: Clock,
  ongoing: CircleDot,
  completed: CheckCircle2,
};

function formatDate(date) {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function TaskCard({ setUpdateNote }) {
  const [loading, setLoading] = useState(true);
  const [filterNotes, setFilterNotes] = useState("all");
  const [search, setSearch] = useState("");

  const user = useUserStore((state) => state.user);
  const notesData = useNotes((state) => state.notes);
  const setNotes = useNotes((state) => state.setNotes);
  const deleteNote = useNotes((state) => state.deleteNote);
  const setSelectedNote = useNotes((state) => state.setSelectedNote);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        setLoading(true);

        const response = await api.get("/api/v1/alltask");
        console.log("Notes Response:", response.data);
        setNotes(response.data.tasks || []);
      } catch (error) {
        console.error(
          "Error fetching notes:",
          error.response?.data || error.message,
        );

        toast.error("Failed to fetch notes");
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchNotes();
    }
  }, [user?.id, setNotes]);

  const handleDelete = async (id) => {
    try {
      const response = await api.delete(`/api/v1/deletetask/${id}`);
      deleteNote(id);
      toast.success("Task Deleted successfully !");
      console.log(response.data);
    } catch (error) {
      console.error(
        "Error deleting note:",
        error.response?.data || error.message,
      );
      toast.error("Failed to delete note");
    }
  };

  const filteredNotes = useMemo(() => {
    const query = search.trim().toLowerCase();

    // Search by Filters
    return notesData.filter((note) => {
      const matchesStatus =
        filterNotes === "all" || note.status === filterNotes;

      // Search by input fields
      const matchesSearch =
        (note.title || "").toLowerCase().includes(query) ||
        (note.task || "").toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [notesData, filterNotes, search]);

  const filters = [
    { label: "All Notes", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Ongoing", value: "ongoing" },
    { label: "Completed", value: "completed" },
  ];

  const activeFilter = filters.find((filter) => filter.value === filterNotes);

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-4 justify-between mb-7">
        <div className="relative w-full md:max-w-md">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
          />

          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your notes..."
            className="pl-11 pr-10 h-11 bg-zinc-900/70 border-zinc-800 rounded-xl text-white placeholder:text-zinc-600 focus-visible:ring-blue-500"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {filters.map((filter) => (
            <Button
              key={filter.value}
              size="sm"
              variant="outline"
              onClick={() => setFilterNotes(filter.value)}
              className={`rounded-lg whitespace-nowrap ${
                filterNotes === filter.value
                  ? "bg-blue-600 border-blue-600 text-white hover:bg-blue-500 hover:text-white"
                  : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              }`}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold text-white">
            {filterNotes === "all"
              ? "All Notes"
              : `${activeFilter?.label} Notes`}
          </h2>

          <p className="text-xs text-zinc-500 mt-1">
            {search
              ? `Search results for "${search}"`
              : "Your recently created notes"}
          </p>
        </div>

        <span className="text-xs text-zinc-500">
          {filteredNotes.length} {filteredNotes.length === 1 ? "note" : "notes"}
        </span>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-zinc-700 border-t-cyan-400 rounded-full animate-spin" />
        </div>
      ) : filteredNotes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4">
            <Search size={24} className="text-zinc-500" />
          </div>

          <h3 className="text-lg font-semibold text-white">No notes found</h3>

          <p className="text-sm text-zinc-500 mt-2">
            {search
              ? "Try searching with a different keyword."
              : filterNotes !== "all"
                ? `You don't have any ${filterNotes} notes yet.`
                : "Create your first note to get started."}
          </p>

          {(search || filterNotes !== "all") && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearch("");
                setFilterNotes("all");
              }}
              className="mt-4 border-zinc-700 text-zinc-300 hover:bg-zinc-800"
            >
              Clear Filters
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredNotes.map((note) => {
            const StatusIcon = statusIcons[note.status] || CircleDot;

            return (
              <Card
                key={note.id}
                className="group bg-zinc-900/60 border-zinc-800 rounded-2xl hover:border-zinc-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20"
              >
                <CardContent className="p-5">
                  {/* Card Actions */}
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <Badge
                      className={`capitalize border ${
                        statusStyles[note.status] ||
                        "bg-zinc-500/10 text-zinc-400 border-zinc-500/20"
                      }`}
                    >
                      <StatusIcon size={13} className="mr-1" />
                      {note.status}
                    </Badge>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-blue-500/10 hover:text-blue-400 hover:border-blue-500/40"
                        onClick={() => {
                          setSelectedNote(note);
                          setUpdateNote(true);
                        }}
                      >
                        <Pencil size={14} className="mr-2" />
                        Edit
                      </Button>

                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-zinc-500 hover:text-red-500 hover:bg-red-500/10"
                        onClick={() => handleDelete(note.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>

                  {/* Note Content */}
                  <div className="min-h-27.5">
                    <h3 className="text-lg font-semibold text-white mb-3 line-clamp-1">
                      {note.title}
                    </h3>

                    <p className="text-sm text-zinc-400 leading-relaxed overflow-y-scroll hide-scrollbar line-clamp-3">
                      {note.task}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mt-6 pt-4 border-t border-zinc-800/80">
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <CalendarDays size={14} />
                      <span>{formatDate(note.createdAt)}</span>
                    </div>

                    <span className="text-xs text-zinc-600">
                      Updated {formatDate(note.updatedAt)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default TaskCard;
