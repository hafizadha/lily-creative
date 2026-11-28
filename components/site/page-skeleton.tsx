export function PageSkeleton() {
  return (
    <div className="container-site min-h-[70vh] py-16 lg:py-24">
      <div className="h-3 w-20 animate-pulse rounded-full bg-line/70" />
      <div className="mt-6 h-12 w-full max-w-xl animate-pulse rounded-lg bg-line/50 sm:h-16" />
      <div className="mt-4 h-4 w-full max-w-md animate-pulse rounded bg-line/40" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="aspect-[4/5] animate-pulse rounded-xl bg-cream-deep"
          />
        ))}
      </div>
    </div>
  );
}
