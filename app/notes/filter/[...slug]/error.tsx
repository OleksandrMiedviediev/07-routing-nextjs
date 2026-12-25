"use client";

export default function FilteredNotesError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main role="alert">
      <p>Could not load notes. {error.message}</p>
      <button type="button" onClick={retry}>
        Try again
      </button>
    </main>
  );
}
