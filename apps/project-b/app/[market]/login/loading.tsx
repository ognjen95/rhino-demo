import { PageContainer } from '@repo/ui/layouts';

export default function LoginLoading() {
  return (
    <PageContainer size="sm">
      <div className="mx-auto max-w-md animate-pulse">
        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <div className="mb-6 space-y-2 text-center">
            <div className="mx-auto h-7 w-32 rounded bg-muted" />
            <div className="mx-auto h-4 w-48 rounded bg-muted" />
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="h-4 w-16 rounded bg-muted" />
              <div className="h-10 w-full rounded-md bg-muted" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-20 rounded bg-muted" />
              <div className="h-10 w-full rounded-md bg-muted" />
            </div>
            <div className="h-10 w-full rounded-md bg-muted" />
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
