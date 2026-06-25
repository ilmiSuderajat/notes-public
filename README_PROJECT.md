# 📝 My Notes - MVVM + Clean Code + Supabase

Aplikasi Notes modern dengan arsitektur MVVM, prinsip Clean Code, dan backend Supabase.

## 🎯 Features

✨ **CRUD Operations**
- Create, Read, Update, Delete notes
- Real-time synchronization dengan Supabase

🏗️ **MVVM Architecture**
- Clear separation of concerns
- ViewModel menggunakan Zustand
- Service layer untuk API calls
- Type-safe dengan TypeScript

🎨 **Clean Code**
- Single Responsibility Principle
- Consistent naming conventions
- Error handling di setiap layer
- Utility functions untuk reusability

📱 **Responsive Design**
- Mobile-first approach
- Tailwind CSS styling
- Smooth transitions dan animations

🔄 **State Management**
- Zustand untuk ViewModel
- Redux DevTools integration
- Real-time state updates

---

## 📁 Project Structure

```
my-notes/
├── app/
│   ├── components/              # React Views (Presentational Layer)
│   │   ├── Notes.tsx           # Main orchestrator component
│   │   ├── NoteList.tsx        # List view
│   │   ├── NoteItem.tsx        # Individual item
│   │   ├── NoteEditor.tsx      # Create/Edit form
│   │   └── NoteDetail.tsx      # Detail view
│   │
│   ├── models/                  # Data Models & Interfaces
│   │   ├── Note.ts             # Note data model
│   │   └── User.ts             # User data model
│   │
│   ├── services/                # Business Logic Layer
│   │   ├── supabaseClient.ts   # Supabase initialization
│   │   └── noteService.ts      # API calls & operations
│   │
│   ├── viewmodels/              # State Management (MVVM)
│   │   └── noteViewModel.ts    # Zustand store with actions
│   │
│   ├── utils/                   # Helper Functions
│   │   └── stringUtils.ts      # Utility functions
│   │
│   ├── hooks/                   # Custom Hooks (for future use)
│   ├── layout.tsx
│   └── page.tsx
│
├── public/                       # Static assets
├── .env.local                   # Environment variables
├── database.sql                 # Database schema
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
├── SETUP.md                     # Setup instructions
├── ARCHITECTURE.md              # Architecture explanation
├── DEVELOPER_GUIDE.md           # Development guidelines
└── README.md                    # This file
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm atau yarn
- Supabase account

### Setup Steps

1. **Clone/navigate ke project**
```bash
cd my-notes
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup Supabase**
   - Buat project di [supabase.com](https://supabase.com)
   - Copy Project URL dan Anon Key
   - Edit `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

4. **Setup Database**
   - Buka SQL Editor di Supabase
   - Jalankan script dari `database.sql`

5. **Run development server**
```bash
npm run dev
```

Buka http://localhost:3000 di browser! 🎉

---

## 🏗️ Architecture Explanation

### MVVM Pattern

```
View (Components) ↔ ViewModel (State) ↔ Service (API) ↔ Supabase (DB)
```

1. **View Layer** (`app/components/`)
   - React components yang menampilkan UI
   - Menggunakan state dari ViewModel
   - Tidak ada business logic

2. **ViewModel Layer** (`app/viewmodels/`)
   - Zustand store untuk state management
   - Business logic dan actions
   - Intermediate antara View dan Service

3. **Service Layer** (`app/services/`)
   - Pure functions untuk API calls
   - Error handling
   - Data transformation

4. **Model Layer** (`app/models/`)
   - TypeScript interfaces
   - Data structures

---

## 📚 Key Technologies

| Technology | Purpose |
|-----------|---------|
| **Next.js 16** | React framework dengan SSR |
| **React 19** | UI library |
| **TypeScript** | Type safety |
| **Supabase** | Backend & Database |
| **Zustand** | State management |
| **Tailwind CSS** | Styling |

---

## 💡 Development Workflows

### Adding a New Feature

1. **Define Model** di `app/models/`
   ```typescript
   export interface Tag {
     id: string;
     name: string;
   }
   ```

2. **Create Service** di `app/services/`
   ```typescript
   async createTag(tag: Tag): Promise<Tag> {
     // API call
   }
   ```

3. **Update ViewModel** di `app/viewmodels/`
   ```typescript
   createTag: async (tag: Tag) => {
     // Business logic
   }
   ```

4. **Build Component** di `app/components/`
   ```typescript
   const tag = useNoteStore(state => state.tags);
   ```

### Error Handling

Errors handled di setiap layer:
- **Service**: Throws meaningful errors
- **ViewModel**: Catches dan stores di state
- **Component**: Displays error UI

---

## 🔒 Best Practices Implemented

✅ **Clean Code**
- Single Responsibility: Each file has one job
- DRY: Reusable utilities
- SOLID principles

✅ **Type Safety**
- TypeScript interfaces everywhere
- Strong typing di props
- No `any` types

✅ **Error Handling**
- Try-catch di service layer
- Error state di ViewModel
- User-friendly error messages

✅ **Performance**
- Code splitting ready
- Zustand selectors for optimization
- Async operations di ViewModel

✅ **Maintainability**
- Clear folder structure
- Consistent naming conventions
- Comprehensive documentation

---

## 📖 Documentation Files

- **[SETUP.md](./SETUP.md)** - Detailed setup instructions
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Architecture diagrams & explanation
- **[DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md)** - Best practices & patterns
- **[database.sql](./database.sql)** - Database schema

---

## 🎓 Learning Resources

- [MVVM Pattern](https://en.wikipedia.org/wiki/Model%E2%80%93view%E2%80%93viewmodel)
- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Zustand Guide](https://github.com/pmndrs/zustand)
- [Clean Code Principles](https://www.oreilly.com/library/view/clean-code-a/9780136083238/)

---

## 🐛 Troubleshooting

**Build error about Supabase environment?**
→ Pastikan `.env.local` ada dan benar

**"Table 'notes' not found"?**
→ Jalankan SQL dari `database.sql` di Supabase

**Components not updating?**
→ Pastikan Zustand hook digunakan dengan benar

Lihat **[DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md)** untuk troubleshooting lebih detail.

---

## 📝 License

This project is open source and available under the MIT License.

---

## 🤝 Contributing

Ikuti patterns yang sudah ada:
1. Follow MVVM architecture
2. Add types untuk semua data
3. Handle errors di service layer
4. Update documentation

---

**Happy Coding!** 🚀

Dibuat dengan ❤️ menggunakan Next.js, TypeScript, Supabase, dan Zustand.
