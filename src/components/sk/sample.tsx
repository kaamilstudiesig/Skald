// Marks placeholder content until the client's real data replaces it (see content/site.ts).
export function Sample({ show }: { show?: boolean }) {
  if (!show) return null;
  return (
    <span className="sk-sample" title="Placeholder content. Replace with real data before launch.">
      Sample
    </span>
  );
}
