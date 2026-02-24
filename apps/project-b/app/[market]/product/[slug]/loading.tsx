import { PageContainer } from '@repo/ui/layouts';

export default function ProductLoading() {
  return (
    <PageContainer>
      <div className="grid gap-8 md:grid-cols-2 animate-pulse">
        <div className="aspect-square rounded-lg bg-muted" />
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="h-8 w-3/4 rounded bg-muted" />
            <div className="h-5 w-1/4 rounded bg-muted" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-full rounded bg-muted" />
            <div className="h-4 w-full rounded bg-muted" />
            <div className="h-4 w-2/3 rounded bg-muted" />
          </div>
          <div className="flex items-center gap-4">
            <div className="h-8 w-24 rounded bg-muted" />
            <div className="h-6 w-20 rounded bg-muted" />
          </div>
          <div className="flex gap-2">
            <div className="h-6 w-16 rounded-full bg-muted" />
            <div className="h-6 w-16 rounded-full bg-muted" />
            <div className="h-6 w-16 rounded-full bg-muted" />
          </div>
          <div className="h-11 w-full rounded-md bg-muted" />
        </div>
      </div>
    </PageContainer>
  );
}
