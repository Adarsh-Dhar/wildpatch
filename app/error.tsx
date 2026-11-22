"use client";

import { useEffect } from "react";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[v0] Wildpatch page failed to load:", error);
  }, [error]);

  return (
    <main className="game-shell" role="alert">
      <section className="page-content" aria-labelledby="load-error-title">
        <p className="eyebrow">FIELD JOURNAL · CONNECTION CHECK</p>
        <h1 id="load-error-title">The field is taking a moment.</h1>
        <p>
          Wildpatch could not load the latest field data. Your saved progress is
          safe. Check your connection and try again.
        </p>
        <div className="flex flex-wrap gap-3">
          <button className="primary-button" onClick={() => reset()}>
            Try again
          </button>
          <a className="secondary-button" href="/sign-in">
            Sign in
          </a>
        </div>
      </section>
    </main>
  );
}
