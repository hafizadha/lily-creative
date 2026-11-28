export function AdminField({
  label,
  hint,
  children,
  className,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="label">{label}</span>
      {children}
      {hint && (
        <span className="mt-1 block text-[0.68rem] leading-5 text-ink-soft">
          {hint}
        </span>
      )}
    </label>
  );
}
