"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/components/Modal/Modal";
import NoteDetailsClient from "@/app/notes/[id]/NoteDetails.client";
import css from "./NotePreview.module.css";

export default function NotePreview() {
  const router = useRouter();
  const closePreview = useCallback(() => router.back(), [router]);

  return (
    <Modal onClose={closePreview}>
      <div className={css.item}>
        <button className={css.backBtn} type="button" onClick={closePreview}>
          Close
        </button>
        <NoteDetailsClient isPreview />
      </div>
    </Modal>
  );
}
