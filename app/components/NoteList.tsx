"use client";

import { useNoteStore } from "@/app/viewmodels/noteViewModel";
import NoteItem from "./NoteItem";

interface NoteListProps {
  onDetailClick?: () => void;
}

export default function NoteList({ onDetailClick }: NoteListProps) {
  const { notes, loading, error, selectNote } = useNoteStore();

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
        <p className="font-semibold">Terjadi Kesalahan</p>
        <p className="text-sm">{error}</p>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <p className="text-gray-500 text-lg">Belum ada catatan. Buat yang pertama!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onClick={() => {
            selectNote(note);
            onDetailClick?.();
          }}
        />
      ))}
    </div>
  );
}
