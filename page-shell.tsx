/*
 * Per-page wrapper. The shell layout owns the fixed background; each page just
 * needs `relative z-10` to float above it, plus centered column padding.
 *
 * Copy this <main> into any `app/<route>/page.tsx`:
 */
export default function ExamplePage() {
  return (
    <main className="relative z-10 flex flex-1 flex-col items-center px-6 pt-8 pb-24 sm:pt-16">
      {/* page content */}
    </main>
  );
}
