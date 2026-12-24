import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { Suspense } from "react";
import { fetchNotes } from "@/lib/api";
import NotesClient from "./Notes.client";

const PER_PAGE = 12;

export default function NotesPage() {
  return (
    <Suspense fallback={<p>Loading, please wait...</p>}>
      <NotesPageContent />
    </Suspense>
  );
}

async function NotesPageContent() {
  const queryClient = new QueryClient();
  const queryKey = ["notes", 1, ""] as const;

  await queryClient.prefetchQuery({
    queryKey,
    queryFn: () => fetchNotes({ page: 1, perPage: PER_PAGE }),
  });

  const queryState = queryClient.getQueryState(queryKey);
  if (queryState?.status === "error") {
    throw queryState.error;
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient />
    </HydrationBoundary>
  );
}
