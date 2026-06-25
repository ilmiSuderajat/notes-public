import { supabase } from "./supabaseClient";
import { Note, CreateNoteDTO, UpdateNoteDTO } from "@/app/models/Note";

class NoteService {
  async getNotes(): Promise<Note[]> {
    const { data, error } = await supabase
      .from("notes")
      .select("*")
      .order("updated_at", { ascending: false });

    if (error) {
      throw new Error(`Failed to fetch notes: ${error.message}`);
    }

    return (data || []).map(this.mapFromDatabase);
  }

  async getNoteById(id: string): Promise<Note | null> {
    const { data, error } = await supabase
      .from("notes")
      .select("*")
      .eq("id", id)
      .single();

    if (error && error.code !== "PGRST116") {
      throw new Error(`Failed to fetch note: ${error.message}`);
    }

    return data ? this.mapFromDatabase(data) : null;
  }

  async createNote(note: CreateNoteDTO): Promise<Note> {
    const { data, error } = await supabase
      .from("notes")
      .insert([
        {
          title: note.title,
          content: note.content,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create note: ${error.message}`);
    }

    return this.mapFromDatabase(data);
  }

  async updateNote(id: string, note: UpdateNoteDTO): Promise<Note> {
    const { data, error } = await supabase
      .from("notes")
      .update({
        ...(note.title && { title: note.title }),
        ...(note.content && { content: note.content }),
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to update note: ${error.message}`);
    }

    return this.mapFromDatabase(data);
  }

  async deleteNote(id: string): Promise<void> {
    const { error } = await supabase.from("notes").delete().eq("id", id);

    if (error) {
      throw new Error(`Failed to delete note: ${error.message}`);
    }
  }

  private mapFromDatabase(data: any): Note {
    return {
      id: data.id,
      title: data.title,
      content: data.content,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
      userId: data.user_id,
    };
  }
}

export const noteService = new NoteService();
