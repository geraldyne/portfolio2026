export function SectionLabel({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-4 text-sm">
      <span className="font-bold text-terracotta">{number}</span>
      <span className="uppercase tracking-widest text-ink/70">{label}</span>
      <span className="h-px flex-1 bg-ink/20" />
    </div>
  );
}
