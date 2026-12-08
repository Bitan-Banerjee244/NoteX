import React from "react";

import {
  Pencil,
  MoreVertical,
  CalendarDays,
  Clock,
  CircleDot,
  CheckCircle2,
  Search,
  Delete,
  Trash2,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const notes = [
  {
    id: 1,
    title: "Learn Prisma ORM",
    task: "Understand Prisma schema, migrations, relations and CRUD operations with PostgreSQL.",
    status: "ongoing",
    createdAt: "Dec 05, 2026",
    updatedAt: "Dec 07, 2026",
  },
  {
    id: 2,
    title: "Complete React Project",
    task: "Build a responsive dashboard using React, Tailwind CSS and shadcn/ui.",
    status: "pending",
    createdAt: "Dec 06, 2026",
    updatedAt: "Dec 06, 2026",
  },
  {
    id: 3,
    title: "Learn Node.js",
    task: "Understand Express middleware, authentication and REST API development.",
    status: "completed",
    createdAt: "Dec 01, 2026",
    updatedAt: "Dec 04, 2026",
  },
  {
    id: 4,
    title: "DSA Practice",
    task: "Solve important array, string, linked list and binary search problems.",
    status: "ongoing",
    createdAt: "Dec 03, 2026",
    updatedAt: "Dec 07, 2026",
  },
  {
    id: 5,
    title: "Database Revision",
    task: "Revise SQL queries, joins, normalization and database relationships.",
    status: "pending",
    createdAt: "Dec 02, 2026",
    updatedAt: "Dec 03, 2026",
  },
  {
    id: 6,
    title: "Portfolio Development",
    task: "Create a personal developer portfolio showcasing projects and skills.",
    status: "completed",
    createdAt: "Nov 28, 2026",
    updatedAt: "Dec 02, 2026",
  },
];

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

function TaskCard({ updateNote, setUpdateNote }) {
  return (
    <div>
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between mb-7">
        <div className="relative w-full md:max-w-md">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
          />

          <Input
            placeholder="Search your notes..."
            className="pl-11 h-11 bg-zinc-900/70 border-zinc-800 rounded-xl text-white placeholder:text-zinc-600 focus-visible:ring-blue-500"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <Button
            size="sm"
            variant="outline"
            className="rounded-lg whitespace-nowrap bg-blue-600 border-blue-600 text-white hover:bg-blue-500 hover:text-white"
          >
            All Notes
          </Button>

          <Button
            size="sm"
            variant="outline"
            className="rounded-lg whitespace-nowrap bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            Pending
          </Button>

          <Button
            size="sm"
            variant="outline"
            className="rounded-lg whitespace-nowrap bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            Ongoing
          </Button>

          <Button
            size="sm"
            variant="outline"
            className="rounded-lg whitespace-nowrap bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            Completed
          </Button>
        </div>
      </div>

      {/* Notes Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold text-white">All Notes</h2>
          <p className="text-xs text-zinc-500 mt-1">
            Your recently created notes
          </p>
        </div>

        <span className="text-xs text-zinc-500">6 notes</span>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {notes.map((note) => {
          const StatusIcon = statusIcons[note.status];

          return (
            <Card
              key={note.id}
              className="group bg-zinc-900/60 border-zinc-800 rounded-2xl hover:border-zinc-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20"
            >
              <CardContent className="p-5">
                {/* Card Actions */}
                <div className="flex items-start justify-between gap-3 mb-5">
                  <Badge
                    className={`capitalize border ${statusStyles[note.status]}`}
                  >
                    <StatusIcon size={13} className="mr-1" />
                    {note.status}
                  </Badge>

                  <div className="flex items-center gap-2">
                    {/* Edit Button */}
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-blue-500/10 hover:text-blue-400 hover:border-blue-500/40"
                      onClick={() => setUpdateNote(true)}
                    >
                      <Pencil size={14} className="mr-2" />
                      Edit
                    </Button>

                    {/* Options Button */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-zinc-500 hover:text-red-500 hover:bg-red-500/10"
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

                  <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
                    {note.task}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 mt-6 pt-4 border-t border-zinc-800/80">
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <CalendarDays size={14} />
                    <span>{note.createdAt}</span>
                  </div>

                  <span className="text-xs text-zinc-600">
                    Updated {note.updatedAt}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default TaskCard;
