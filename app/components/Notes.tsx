"use client";

import { useEffect, useState } from "react";
import { useNoteStore } from "@/app/viewmodels/noteViewModel";
import NoteList from "./NoteList";
import NoteEditor from "./NoteEditor";
import NoteDetail from "./NoteDetail";

type ViewMode = "list" | "detail" | "create";

export default function Notes() {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const { fetchNotes } = useNoteStore();

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleCreateClick = () => {
    setViewMode("create");
  };

  const handleBackClick = () => {
    setViewMode("list");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-8 text-gray-800">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">My Notes</h1>
          <p className="text-gray-600">Kelola catatan Anda dengan mudah</p>
        </div>

        {viewMode === "list" && (
          <>
            <button
              onClick={handleCreateClick}
              className="mb-6 px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-md"
            >
              + Buat Catatan Baru
            </button>
            <NoteList onDetailClick={() => setViewMode("detail")} />
          </>
        )}

        {viewMode === "create" && (
          <NoteEditor
            onSave={() => handleBackClick()}
            onCancel={handleBackClick}
          />
        )}

        {viewMode === "detail" && (
          <NoteDetail onBack={handleBackClick} />
        )}
      </div>
    </div>
  );
}