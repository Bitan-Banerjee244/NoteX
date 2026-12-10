import React, { useState } from "react";
import NoteFooter from "@/components/NoteFooter";
import TaskCard from "@/components/TaskCard";
import NavBar from "@/components/NavBar";
import StatSection from "@/components/StatSection";
import TaskHeading from "@/components/TaskHeading";
import NoteModal from "@/components/NoteModal";
import UpdateNote from "@/components/UpdateNote";

function Notes() {
  const [createNote, setCreateNote] = useState(false);
  const [updateNote, setUpdateNote] = useState(false);
  

  return (
    <div className="min-h-screen bg-[#080808] text-white relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute top-80 -right-40 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-indigo-600/5 blur-[120px]" />
      </div>

      <NavBar />
      <main className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <TaskHeading setCreateNote={setCreateNote} />
        <StatSection />
        <TaskCard updateNote={updateNote} setUpdateNote={setUpdateNote} />
        <NoteModal createNote={createNote} setCreateNote={setCreateNote} />
        <UpdateNote updateNote={updateNote} setUpdateNote={setUpdateNote} />
        <NoteFooter />
      </main>
    </div>
  );
}

export default Notes;
