"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api";
import previewCss from "@/components/NotePreview/NotePreview.module.css";
import css from "./NoteDetails.module.css";

export default function NoteDetailsClient({
  id,
  isPreview = false,
}: {
  id: string;
  isPreview?: boolean;
}) {
  const noteQuery = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });
  const styles = isPreview ? previewCss : css;

  if (noteQuery.isLoading) {
    return <p>Loading, please wait...</p>;
  }

  if (noteQuery.isError || !noteQuery.data) {
    return <p>Something went wrong.</p>;
  }

  const note = noteQuery.data;

  return (
    <div className={styles.container}>
      <div className={styles.item}>
        <div className={styles.header}>
          <h2>{note.title}</h2>
        </div>
        <p className={styles.tag}>{note.tag}</p>
        <p className={styles.content}>{note.content}</p>
        <p className={styles.date}>
          Created:{" "}
          <time dateTime={note.createdAt}>
            {new Intl.DateTimeFormat("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              timeZone: "UTC",
            }).format(new Date(note.createdAt))}
          </time>
        </p>
      </div>
    </div>
  );
}
