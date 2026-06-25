"use client";

import { Note } from "@/app/models/Note";
import { formatDate, truncateText } from "@/app/utils/stringUtils";

interface NoteItemProps {
  note: Note;
  onClick?: () => void;
}

export default function NoteItem({ note, onClick }: NoteItemProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer p-6 h-full flex flex-col"
    >
      <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2">
        {note.title}
      </h3>
      <p className="text-gray-600 text-sm flex-grow mb-4 line-clamp-3">
        {truncateText(note.content, 120)}
      </p>
      <p className="text-xs text-gray-400">
        {formatDate(note.updatedAt)}
      </p>
    </div>
  );
}
