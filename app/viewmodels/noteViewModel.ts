import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { Note, CreateNoteDTO, UpdateNoteDTO } from "@/app/models/Note";
import { noteService } from "@/app/services/noteService";

interface NoteStore {
  // State
  notes: Note[];
  loading: boolean;
  error: string | null;
  selectedNote: Note | null;

  // Actions
  fetchNotes: () => Promise<void>;
  createNote: (note: CreateNoteDTO) => Promise<void>;
  updateNote: (id: string, note: UpdateNoteDTO) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  selectNote: (note: Note | null) => void;
  clearError: () => void;
}

export const useNoteStore = create<NoteStore>()(
  devtools(
    (set, get) => ({
      // Initial State
      notes: [],
      loading: false,
      error: null,
      selectedNote: null,

      // Actions
      fetchNotes: async () => {
        set({ loading: true, error: null });
        try {
          const notes = await noteService.getNotes();
          set({ notes, loading: false });
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Failed to fetch notes";
          set({ error: errorMessage, loading: false });
        }
      },

      createNote: async (noteData: CreateNoteDTO) => {
        set({ loading: true, error: null });
        try {
          const newNote = await noteService.createNote(noteData);
          set((state) => ({
            notes: [newNote, ...state.notes],
            loading: false,
          }));
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Failed to create note";
          set({ error: errorMessage, loading: false });
        }
      },

      updateNote: async (id: string, noteData: UpdateNoteDTO) => {
        set({ loading: true, error: null });
        try {
          const updatedNote = await noteService.updateNote(id, noteData);
          set((state) => ({
            notes: state.notes.map((note) =>
              note.id === id ? updatedNote : note
            ),
            selectedNote:
              state.selectedNote?.id === id ? updatedNote : state.selectedNote,
            loading: false,
          }));
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Failed to update note";
          set({ error: errorMessage, loading: false });
        }
      },

      deleteNote: async (id: string) => {
        set({ loading: true, error: null });
        try {
          await noteService.deleteNote(id);
          set((state) => ({
            notes: state.notes.filter((note) => note.id !== id),
            selectedNote:
              state.selectedNote?.id === id ? null : state.selectedNote,
            loading: false,
          }));
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Failed to delete note";
          set({ error: errorMessage, loading: false });
        }
      },

      selectNote: (note: Note | null) => {
        set({ selectedNote: note });
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    { name: "NoteStore" }
  )
);
