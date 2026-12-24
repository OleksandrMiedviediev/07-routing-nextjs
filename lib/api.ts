import axios, { type AxiosResponse } from "axios";
import type { NewNote, Note, NoteTag } from "@/types/note";

export interface FetchNotesParams {
  page: number;
  perPage: number;
  search?: string;
  tag?: NoteTag;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
  totalResults?: number;
}

interface NoteResponse {
  note: Note;
}

const api = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
  },
});

export async function fetchNotes(
  params: FetchNotesParams,
): Promise<FetchNotesResponse> {
  const response: AxiosResponse<FetchNotesResponse> = await api.get("/notes", {
    params,
  });
  return response.data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const response: AxiosResponse<NoteResponse | Note> = await api.get(
    `/notes/${id}`,
  );
  return "note" in response.data ? response.data.note : response.data;
}

export async function createNote(note: NewNote): Promise<Note> {
  const response: AxiosResponse<NoteResponse | Note> = await api.post(
    "/notes",
    note,
  );
  return "note" in response.data ? response.data.note : response.data;
}

export async function deleteNote(id: string): Promise<Note> {
  const response: AxiosResponse<NoteResponse | Note> = await api.delete(
    `/notes/${id}`,
  );
  return "note" in response.data ? response.data.note : response.data;
}
