import { PageContainer } from '@repo/ui/layouts';

export default function HomeLoading() {
  return (
    <PageContainer>
      <div className="mx-auto max-w-3xl text-center py-8 animate-pulse">
        <div className="mb-6 mx-auto h-12 w-3/4 rounded bg-muted" />
        <div className="mb-8 mx-auto h-6 w-2/3 rounded bg-muted" />
        <div className="mb-8 mx-auto h-5 w-1/2 rounded bg-muted" />
        <div className="flex justify-center gap-4">
          <div className="h-11 w-32 rounded-md bg-muted" />
          <div className="h-11 w-32 rounded-md bg-muted" />
        </div>
      </div>
    </PageContainer>
  );
}
