import { create } from "zustand";

export const useNotes = create((set) => ({
  notes: [],
  setNotes: (notes) => set({ notes }),
  addNote: (note) => set((state) => ({ notes: [...state.notes, note] })),
  deleteNote: (id) =>
    set((state) => ({
      notes: state.notes.filter((note) => note.id !== id),
    })),
    
  setSelectedNote: (note) => set({ selectedNote: note }),

  updateNoteInStore: (updatedNote) =>
    set((state) => ({
      notes: state.notes.map((note) =>
        note.id === updatedNote.id ? updatedNote : note,
      ),
    })),

  clearSelectedNote: () => set({ selectedNote: null }),
}));

export const useUserStore = create((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user }),
  setIsLoading: (isLoading) => set({ isLoading }),
}));
