export function PlainAndPro({ lay, pro }: { lay: string; pro: string }) {
  return (
    <div className="mt-3 flex flex-col gap-2">
      <p className="text-[15px] leading-[1.45] text-ink">
        <span className="font-semibold">Obično. </span>
        {lay}
      </p>
      <p className="text-[13px] leading-[1.45] text-muted">
        <span className="font-semibold text-ink">Stručno. </span>
        {pro}
      </p>
    </div>
  );
}
