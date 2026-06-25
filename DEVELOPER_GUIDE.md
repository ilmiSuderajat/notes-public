# Developer Guidelines - Best Practices

## 1. Adding a New Feature

### Example: Add Search Functionality

**Step 1: Update ViewModel** (`app/viewmodels/noteViewModel.ts`)
```typescript
interface NoteStore {
  // ... existing state
  searchQuery: string;
  filteredNotes: Note[];
  
  // ... existing actions
  setSearchQuery: (query: string) => void;
  searchNotes: (query: string) => void;
}

export const useNoteStore = create<NoteStore>()((set, get) => ({
  // ... existing state
  searchQuery: "",
  filteredNotes: [],

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
    get().searchNotes(query);
  },

  searchNotes: (query: string) => {
    const { notes } = get();
    const filtered = notes.filter(note =>
      note.title.toLowerCase().includes(query.toLowerCase()) ||
      note.content.toLowerCase().includes(query.toLowerCase())
    );
    set({ filteredNotes: filtered });
  },
}));
```

**Step 2: Create Component** (`app/components/SearchBar.tsx`)
```typescript
"use client";

import { useNoteStore } from "@/app/viewmodels/noteViewModel";

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useNoteStore();

  return (
    <input
      type="text"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      placeholder="Cari catatan..."
      className="w-full px-4 py-2 border rounded-lg"
    />
  );
}
```

---

## 2. Error Handling Pattern

**In Service Layer:**
```typescript
async createNote(note: CreateNoteDTO): Promise<Note> {
  try {
    const { data, error } = await supabase
      .from("notes")
      .insert([...])
      .select()
      .single();

    if (error) {
      // Throw error dengan pesan yang jelas
      throw new Error(`Failed to create note: ${error.message}`);
    }

    return this.mapFromDatabase(data);
  } catch (error) {
    // Service layer throws, ViewModel catches
    throw error;
  }
}
```

**In ViewModel:**
```typescript
createNote: async (noteData: CreateNoteDTO) => {
  set({ loading: true, error: null });
  try {
    const newNote = await noteService.createNote(noteData);
    set(state => ({
      notes: [newNote, ...state.notes],
      loading: false,
    }));
  } catch (error) {
    const errorMessage = error instanceof Error 
      ? error.message 
      : "Unknown error occurred";
    set({ error: errorMessage, loading: false });
  }
}
```

**In Component:**
```typescript
{error && (
  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
    <p className="text-red-700">{error}</p>
  </div>
)}
```

---

## 3. Type Safety Best Practices

❌ **Bad - No types:**
```typescript
const getNotes = async () => {
  const response = await fetch('/api/notes');
  const data = await response.json();
  return data;
};
```

✅ **Good - With types:**
```typescript
import { Note } from "@/app/models/Note";

async function getNotes(): Promise<Note[]> {
  const { data, error } = await supabase
    .from("notes")
    .select("*");
  
  if (error) throw new Error(error.message);
  
  return (data || []).map(mapFromDatabase);
}
```

---

## 4. Component Composition

**Keep components small and focused:**

```
✅ GOOD:
Notes.tsx (orchestrator) → NoteList + NoteEditor + NoteDetail
NoteList → NoteItem (reusable)
NoteEditor → form fields

❌ BAD:
Notes.tsx (mega component with everything)
```

---

## 5. Zustand Store Usage

**Access store in component:**
```typescript
"use client";

import { useNoteStore } from "@/app/viewmodels/noteViewModel";

export default function MyComponent() {
  // ✅ Good - selective destructuring
  const { notes, loading, fetchNotes } = useNoteStore(
    state => ({
      notes: state.notes,
      loading: state.loading,
      fetchNotes: state.fetchNotes,
    })
  );

  // Alternative - direct access (less optimal for performance)
  // const store = useNoteStore();
  
  return (
    // ...
  );
}
```

---

## 6. Naming Conventions

### Files
```
Components: PascalCase (NoteList.tsx)
Services: camelCase (noteService.ts)
Utilities: camelCase (stringUtils.ts)
Hooks: camelCase (useNotes.ts)
Models: PascalCase (Note.ts)
```

### Functions
```
✅ Good names:
- fetchNotes()
- createNote()
- formatDate()
- truncateText()
- handleCreateClick()

❌ Bad names:
- getStuff()
- process()
- fn()
- handle()
```

### Variables
```
✅ Good:
const isLoading = false;
const notesArray = [];
const selectedNoteId = "123";

❌ Bad:
const loading = false;  // could be boolean or state
const notes = [];       // ambiguous
const id = "123";       // what id?
```

---

## 7. Data Flow Rules

1. **Components never directly call Supabase**
   - Use Service layer

2. **Services are pure functions**
   - Single responsibility
   - No side effects

3. **ViewModel owns all state**
   - Components read from ViewModel
   - Actions in ViewModel modify state

4. **Error handling in layers**
   - Service: throws errors
   - ViewModel: catches and stores in state
   - Component: displays error UI

---

## 8. Performance Tips

### 1. Use Zustand selectors
```typescript
// ✅ Only re-render when notes change
const notes = useNoteStore(state => state.notes);

// ❌ Re-render on every store update
const store = useNoteStore();
```

### 2. Memoize callbacks
```typescript
"use client";

import { useCallback } from "react";
import { useNoteStore } from "@/app/viewmodels/noteViewModel";

export default function NoteItem({ note }) {
  const deleteNote = useNoteStore(state => state.deleteNote);
  
  // ✅ Memoized callback
  const handleDelete = useCallback(() => {
    deleteNote(note.id);
  }, [deleteNote, note.id]);

  return <button onClick={handleDelete}>Delete</button>;
}
```

### 3. Lazy load heavy components
```typescript
import dynamic from "next/dynamic";

const NoteDetail = dynamic(() => import("./NoteDetail"));
```

---

## 9. Testing Structure

```
app/
├── __tests__/
│   ├── services/
│   │   └── noteService.test.ts
│   ├── viewmodels/
│   │   └── noteViewModel.test.ts
│   └── components/
│       └── NoteItem.test.tsx
```

---

## 10. Code Review Checklist

- [ ] Types defined correctly?
- [ ] Error handling in place?
- [ ] Component is focused (single responsibility)?
- [ ] No hardcoded values?
- [ ] Loading/error states shown?
- [ ] API calls in service layer only?
- [ ] ViewModel action logic clear?
- [ ] Comments for complex logic?
- [ ] Naming makes sense?
- [ ] No console.log left?

---

## Common Mistakes to Avoid

❌ **Calling Supabase directly in components**
```typescript
// BAD
const NoteList = () => {
  useEffect(() => {
    supabase.from("notes").select("*"); // NO!
  }, []);
};
```

❌ **Storing sensitive data in state**
```typescript
// BAD
const { token } = useNoteStore(); // NO! Use secure cookie
```

❌ **Not handling errors**
```typescript
// BAD
const data = await noteService.getNotes();
setState(data); // What if it fails?
```

❌ **Large monolithic components**
```typescript
// BAD
export default function NoteManagement() {
  // 500 lines of code...
}

// GOOD
export default function NoteManagement() {
  return (
    <NoteList />
    <NoteEditor />
    <NoteSearch />
  );
}
```

---

## Quick Command Reference

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run lint         # Run linter

# Database
# Run SQL from database.sql in Supabase dashboard
```

---

Happy Coding! 🚀
