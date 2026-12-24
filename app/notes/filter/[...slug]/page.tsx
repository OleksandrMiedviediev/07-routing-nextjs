import { Suspense } from "react";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { fetchNotes } from "@/lib/api";
import { NOTE_TAGS, type NoteTag } from "@/types/note";
import NotesClient from "../../Notes.client";

const PER_PAGE = 12;

function isNoteTag(value: string): value is NoteTag {
  return NOTE_TAGS.some((tag) => tag === value);
}

export default async function FilteredNotesPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  return (
    <Suspense fallback={<p>Loading notes...</p>}>
      <FilteredNotesContent params={params} />
    </Suspense>
  );
}

async function FilteredNotesContent({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  if (slug.length !== 1) {
    notFound();
  }

  const filter = slug[0];
  let tag: NoteTag | undefined;

  if (filter !== "all") {
    if (!isNoteTag(filter)) {
      notFound();
    }
    tag = filter;
  }

  const queryClient = new QueryClient();
  const queryKey = ["notes", 1, "", tag ?? "all"] as const;

  await queryClient.prefetchQuery({
    queryKey,
    queryFn: () =>
      fetchNotes({
        page: 1,
        perPage: PER_PAGE,
        ...(tag ? { tag } : {}),
      }),
  });

  const queryState = queryClient.getQueryState(queryKey);
  if (queryState?.status === "error") {
    throw queryState.error;
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient key={tag ?? "all"} tag={tag} />
    </HydrationBoundary>
  );
}
