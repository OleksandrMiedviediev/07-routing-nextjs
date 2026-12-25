import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { Suspense } from "react";
import SidebarNotes from "../filter/@sidebar/SidebarNotes";
import layoutCss from "../LayoutNotes.module.css";
import { fetchNotes } from "@/lib/api";
import NotesClient from "@/components/Notes/NotesClient";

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
  const queryKey = ["notes", 1, "", "all"] as const;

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
      <div className={layoutCss.container}>
        <aside className={layoutCss.sidebar}>
          <SidebarNotes />
        </aside>
        <section className={layoutCss.notesWrapper}>
          <NotesClient />
        </section>
      </div>
    </HydrationBoundary>
  );
}
