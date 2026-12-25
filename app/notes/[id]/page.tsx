import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { fetchNoteById } from "@/lib/api";
import NoteDetailsClient from "./NoteDetails.client";

export default function NoteDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading, please wait...</p>}>
      <NoteDetailsContent params={params} />
    </Suspense>
  );
}

async function NoteDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const queryClient = new QueryClient();
  const queryKey = ["note", id] as const;

  await queryClient.prefetchQuery({
    queryKey,
    queryFn: () => fetchNoteById(id),
  });

  const queryState = queryClient.getQueryState(queryKey);
  if (queryState?.status === "error") {
    if (
      isAxiosError(queryState.error) &&
      queryState.error.response?.status === 404
    ) {
      notFound();
    }

    throw queryState.error;
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteDetailsClient id={id} />
    </HydrationBoundary>
  );
}
