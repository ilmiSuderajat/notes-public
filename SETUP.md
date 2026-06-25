# Setup Aplikasi Notes dengan MVVM, Clean Code, dan Supabase

## 📋 Daftar Checklist Setup

Ikuti langkah-langkah berikut untuk setup aplikasi:

### 1. Setup Supabase Project

- [ ] Buat akun di [supabase.com](https://supabase.com)
- [ ] Buat project baru
- [ ] Copy `Project URL` dan `Anon Key` dari settings

### 2. Setup Database

- [ ] Di Supabase, buka SQL Editor
- [ ] Jalankan script dari file `database.sql`
- [ ] Verifikasi table `notes` sudah dibuat

### 3. Konfigurasi Environment Variables

1. Edit file `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

2. Ganti dengan nilai dari project Supabase Anda

### 4. Install Dependencies

```bash
npm install
```

### 5. Jalankan Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

---

## 🏗️ Arsitektur Aplikasi

### Struktur Folder

```
app/
├── components/          # React Views (Presentational Layer)
│   ├── Notes.tsx       # Main component
│   ├── NoteList.tsx    # Display notes list
│   ├── NoteItem.tsx    # Individual note item
│   ├── NoteEditor.tsx  # Form untuk create/edit
│   └── NoteDetail.tsx  # Detail view
├── models/             # Data Models & Interfaces
│   ├── Note.ts         # Note model
│   └── User.ts         # User model
├── services/           # Business Logic Layer
│   ├── supabaseClient.ts  # Supabase initialization
│   └── noteService.ts     # API calls
├── viewmodels/         # State Management (ViewModel Layer)
│   └── noteViewModel.ts   # Zustand store
├── utils/              # Helper Functions
│   └── stringUtils.ts  # Utility functions
└── hooks/              # Custom Hooks (empty for future use)
```

### MVVM Pattern

1. **Model** (`app/models/`)
   - Defines data structures
   - Interfaces untuk type safety

2. **ViewModel** (`app/viewmodels/`)
   - Manages state dengan Zustand
   - Business logic
   - Actions untuk CRUD operations

3. **View** (`app/components/`)
   - React components
   - UI logic
   - Menggunakan ViewModel store

4. **Service** (`app/services/`)
   - API calls ke Supabase
   - Data transformation
   - Error handling

### Clean Code Principles

✅ **Single Responsibility**: Setiap file punya satu tanggung jawab
✅ **Separation of Concerns**: Model, Service, ViewModel, Component terpisah
✅ **Type Safety**: TypeScript interfaces di semua tempat
✅ **Error Handling**: Try-catch di service layer
✅ **Reusability**: Utility functions untuk common operations
✅ **Naming Conventions**: Nama yang descriptive dan konsisten

---

## 🔧 Key Features

### Fitur Utama

- ✅ Create Notes - Buat catatan baru
- ✅ Read Notes - Tampilkan daftar catatan
- ✅ Update Notes - Edit catatan yang ada
- ✅ Delete Notes - Hapus catatan
- ✅ Responsive Design - Mobile-friendly UI
- ✅ Loading States - Indikator loading
- ✅ Error Handling - Error messages yang jelas
- ✅ Date Formatting - Format tanggal yang readable

---

## 📦 Dependencies

```json
{
  "dependencies": {
    "next": "16.2.9",
    "react": "19.2.4",
    "react-dom": "19.2.4",
    "@supabase/supabase-js": "latest",
    "zustand": "latest"
  }
}
```

---

## 🚀 Development Tips

### 1. Debugging State

Zustand devtools terintegrasi. Buka Redux DevTools browser extension untuk melihat state changes.

### 2. Adding New Features

Ikuti pattern yang sudah ada:
```
1. Create Model (app/models/)
2. Create Service (app/services/)
3. Add ViewModel action (app/viewmodels/)
4. Create Component (app/components/)
```

### 3. API Calls

Semua API calls di `app/services/noteService.ts`. Contoh:

```typescript
async getNotes(): Promise<Note[]> {
  const { data, error } = await supabase
    .from("notes")
    .select("*");
  
  if (error) throw new Error(error.message);
  return data;
}
```

### 4. State Management

Menggunakan Zustand store di `app/viewmodels/noteViewModel.ts`:

```typescript
const { notes, loading, error, fetchNotes } = useNoteStore();
```

---

## 🐛 Troubleshooting

### Error: "Missing Supabase environment variables"
→ Pastikan `.env.local` sudah diisi dengan benar dan server di-restart

### Error: "Failed to fetch notes"
→ Cek apakah table `notes` sudah dibuat di Supabase
→ Cek apakah RLS policy mengizinkan read access

### Error: "Cannot find module"
→ Jalankan `npm install` ulang
→ Clear node_modules: `rm -rf node_modules && npm install`

---

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 📝 Notes

- Aplikasi ini menggunakan Supabase dengan RLS policy yang permissive untuk demo
- Untuk production, setup authentication dan RLS policy yang proper
- Database schema bisa di-extend sesuai kebutuhan

Selamat! Aplikasi Notes Anda sudah siap! 🎉
