# MVVM Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      React Components (Views)               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │ Notes.tsx    │  │ NoteList.tsx │  │ NoteDetail   │       │
│  │ (Main View)  │  │ (List View)  │  │ (Detail View)│       │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘       │
│         │                  │                  │              │
│         └──────────────────┼──────────────────┘              │
│                            │                                │
└────────────────────────────┼────────────────────────────────┘
                             │
                             ▼ useNoteStore()
┌─────────────────────────────────────────────────────────────┐
│                    Zustand Store (ViewModel)                │
│  ┌─────────────────────────────────────────────────────────┐│
│  │  State:                    Actions:                      ││
│  │  - notes: Note[]           - fetchNotes()               ││
│  │  - loading: boolean        - createNote()               ││
│  │  - error: string           - updateNote()               ││
│  │  - selectedNote: Note      - deleteNote()               ││
│  │                                                          ││
│  │  (Business Logic & State Management)                    ││
│  └──────────────────────────┬──────────────────────────────┘│
└─────────────────────────────┼────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                 Services (API Layer)                        │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  noteService.ts                                        │ │
│  │  - getNotes()                                          │ │
│  │  - getNoteById(id)                                     │ │
│  │  - createNote(note)                                    │ │
│  │  - updateNote(id, note)                                │ │
│  │  - deleteNote(id)                                      │ │
│  │  - mapFromDatabase(data)                               │ │
│  └──────────────────────────┬──────────────────────────────┘ │
└─────────────────────────────┼────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│           Supabase Client (Database Driver)                 │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  supabaseClient.ts                                     │ │
│  │  - Initialized Supabase instance                       │ │
│  │  - Database connection                                 │ │
│  └──────────────────────────┬──────────────────────────────┘ │
└─────────────────────────────┼────────────────────────────────┘
                              │
                              ▼
                    ┌─────────────────────┐
                    │  Supabase Backend   │
                    │  (Database & Auth)  │
                    └─────────────────────┘


Data Flow Direction:
Components ──> ViewModel ──> Services ──> Supabase ──> Database
   │                                            │
   └────────────── Response ─────────────────────┘
```

## Component Communication

```
NoteList (View)
    ↓
selectNote(note) ──→ useNoteStore() ──→ selectedNote state
    ↓
onClick handler
    ↓
NoteDetail (View) ← reads selectedNote from store
```

## Data Models

```
Note Interface:
├── id: string (UUID)
├── title: string
├── content: string
├── createdAt: string (ISO timestamp)
├── updatedAt: string (ISO timestamp)
└── userId: string

CreateNoteDTO:
├── title: string
└── content: string

UpdateNoteDTO:
├── title?: string (optional)
└── content?: string (optional)
```

## State Flow (Zustand Store)

```
Initial State:
{
  notes: [],
  loading: false,
  error: null,
  selectedNote: null
}
        │
        ▼
User Action (e.g., click "Create")
        │
        ▼
Component calls: createNote(noteData)
        │
        ▼
ViewModel sets: { loading: true, error: null }
        │
        ▼
Service calls: noteService.createNote()
        │
        ▼
Supabase API call
        │
        ▼
Response received
        │
        ├─ Success: Update state with new note
        └─ Error: Set error message
        │
        ▼
Component re-renders with updated state
```
