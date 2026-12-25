"use client";

import { useState, type ChangeEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useDebouncedCallback } from "use-debounce";
import Modal from "@/components/Modal/Modal";
import NoteForm from "@/components/NoteForm/NoteForm";
import NoteList from "@/components/NoteList/NoteList";
import Pagination from "@/components/Pagination/Pagination";
import SearchBox from "@/components/SearchBox/SearchBox";
import { createNote, deleteNote, fetchNotes } from "@/lib/api";
import type { NewNote, NoteTag } from "@/types/note";
import css from "./NotesClient.module.css";

const PER_PAGE = 12;

export default function NotesClient({ tag }: { tag?: NoteTag } = {}) {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const queryClient = useQueryClient();

  const notesQuery = useQuery({
    queryKey: ["notes", page, search, tag ?? "all"],
    queryFn: () =>
      fetchNotes({
        page,
        perPage: PER_PAGE,
        search: search || undefined,
        ...(tag ? { tag } : {}),
      }),
  });

  const createMutation = useMutation({
    mutationFn: (note: NewNote) => createNote(note),
    onSuccess: () => {
      setIsModalOpen(false);
      setPage(1);
      void queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteNote(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  const debouncedSearch = useDebouncedCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, 300);

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchInput(value);
    debouncedSearch(value);
  };

  return (
    <main className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={searchInput} onChange={handleSearchChange} />
        <Pagination
          pageCount={notesQuery.data?.totalPages ?? 0}
          currentPage={page}
          onPageChange={setPage}
        />
        <button
          className={css.button}
          type="button"
          onClick={() => setIsModalOpen(true)}
        >
          Create note +
        </button>
      </header>

      {notesQuery.isPending && <p>Loading notes...</p>}
      {notesQuery.isError && <p>Could not load notes.</p>}
      {notesQuery.data && (
        <NoteList
          notes={notesQuery.data.notes}
          onDelete={(id) => deleteMutation.mutate(id)}
          isDeleting={deleteMutation.isPending}
        />
      )}
      {createMutation.isError && <p>Could not create note.</p>}
      {deleteMutation.isError && <p>Could not delete note.</p>}

      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <NoteForm
            onSubmit={(values) => createMutation.mutate(values)}
            onCancel={() => setIsModalOpen(false)}
            isSubmitting={createMutation.isPending}
            initialTag={tag}
          />
        </Modal>
      )}
    </main>
  );
}
