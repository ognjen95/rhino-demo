import { PageContainer, PageHeader } from '@repo/ui/layouts';

export default function ProductsLoading() {
  return (
    <PageContainer>
      <PageHeader.Root>
        <div className="h-8 w-48 rounded bg-muted animate-pulse" />
      </PageHeader.Root>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-lg border bg-card p-4"
          >
            <div className="aspect-square rounded-md bg-muted" />
            <div className="mt-4 space-y-2">
              <div className="h-4 w-3/4 rounded bg-muted" />
              <div className="h-4 w-1/2 rounded bg-muted" />
            </div>
          </div>
        ))}
      </div>
    </PageContainer>
  );
}
