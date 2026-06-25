"use client";

import { useState } from "react";
import { useNoteStore } from "@/app/viewmodels/noteViewModel";
import { formatDate } from "@/app/utils/stringUtils";

interface NoteDetailProps {
  onBack?: () => void;
}

export default function NoteDetail({ onBack }: NoteDetailProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const { selectedNote, updateNote, deleteNote, loading } = useNoteStore();

  if (!selectedNote) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8 text-center">
        <p className="text-gray-500">Tidak ada catatan yang dipilih</p>
        <button
          onClick={onBack}
          className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          Kembali
        </button>
      </div>
    );
  }

  const handleEditStart = () => {
    setEditTitle(selectedNote.title);
    setEditContent(selectedNote.content);
    setIsEditing(true);
  };

  const handleEditSave = async () => {
    if (!editTitle.trim() || !editContent.trim()) {
      alert("Judul dan konten tidak boleh kosong");
      return;
    }

    await updateNote(selectedNote.id, {
      title: editTitle.trim(),
      content: editContent.trim(),
    });

    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (confirm("Apakah Anda yakin ingin menghapus catatan ini?")) {
      await deleteNote(selectedNote.id);
      onBack?.();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg max-w-3xl mx-auto">
      <div className="p-8">
        <button
          onClick={onBack}
          className="mb-6 text-indigo-600 hover:text-indigo-700 font-semibold flex items-center gap-2"
        >
          ← Kembali
        </button>

        {isEditing ? (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Judul
              </label>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Konten
              </label>
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                rows={12}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                disabled={loading}
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleEditSave}
                disabled={loading}
                className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50"
              >
                {loading ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
              <button
                onClick={() => setIsEditing(false)}
                disabled={loading}
                className="flex-1 px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 disabled:opacity-50"
              >
                Batal
              </button>
            </div>
          </div>
        ) : (
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {selectedNote.title}
            </h1>
            <p className="text-sm text-gray-500 mb-6">
              Diperbarui: {formatDate(selectedNote.updatedAt)}
            </p>

            <div className="prose prose-sm max-w-none mb-8">
              <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                {selectedNote.content}
              </p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleEditStart}
                disabled={loading}
                className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                disabled={loading}
                className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 disabled:opacity-50"
              >
                {loading ? "Menghapus..." : "Hapus"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
