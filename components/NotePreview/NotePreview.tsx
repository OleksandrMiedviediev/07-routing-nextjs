"use client";

import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import Modal from "@/components/Modal/Modal";
import NoteDetailsClient from "@/app/notes/[id]/NoteDetails.client";
import css from "./NotePreview.module.css";

export default function NotePreview() {
  const router = useRouter();
  const pathname = usePathname();
  const id = pathname.split("/").filter(Boolean).at(-1);
  const closePreview = useCallback(() => router.back(), [router]);

  return (
    <Modal onClose={closePreview}>
      <div className={css.item}>
        <button className={css.backBtn} type="button" onClick={closePreview}>
          Close
        </button>
        {id ? (
          <NoteDetailsClient id={id} isPreview />
        ) : (
          <p>Could not determine the note ID.</p>
        )}
      </div>
    </Modal>
  );
}
