/* eslint-disable @next/next/no-img-element */
// The real Skald mark, keyed out of the client's logo file (public/brand).
// TODO(client): swap for the original vector logo when he sends it.
export function Mark({ onDark = true, className, width = 18 }: { onDark?: boolean; className?: string; width?: number }) {
  return (
    <img
      src={`/brand/skald-mark${onDark ? "-on-dark" : ""}-${width <= 40 ? 96 : 260}.png`}
      alt=""
      aria-hidden
      width={width}
      height={Math.round(width * 1.64)}
      className={className}
      decoding="async"
    />
  );
}
