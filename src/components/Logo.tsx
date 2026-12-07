export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#007AFF" />
      <path
        fill="#fff"
        fillRule="evenodd"
        d="M10.4 6.8h5.4c3.7 0 6.1 2.15 6.1 5.55s-2.4 5.55-6.1 5.55h-2.3v7.3h-3.1V6.8zm3.1 2.75v5.6h2.15c1.95 0 3.15-1.15 3.15-2.8s-1.2-2.8-3.15-2.8H13.5z"
      />
    </svg>
  );
}

export function LogoLockup({
  markClass = "size-8",
  wordClass = "text-[17px] font-semibold tracking-[-0.045em] text-ink",
}: {
  markClass?: string;
  wordClass?: string;
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className={markClass} />
      <span className={wordClass}>Probir</span>
    </span>
  );
}
