"use client";

import NotesClient from "@/components/Notes/NotesClient";
import type { NoteTag } from "@/types/note";

export default function FilteredNotesClient({ tag }: { tag?: NoteTag }) {
  return <NotesClient key={tag ?? "all"} tag={tag} />;
}
