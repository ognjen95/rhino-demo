import { Card } from '@repo/ui/card';
import { LoginForm } from '@repo/ui/auth';

interface LoginCardProps {
  brandName: string;
  redirectPath: string;
}

export function LoginCard({ brandName, redirectPath }: LoginCardProps) {
  return (
    <div className="mx-auto max-w-md py-8">
      <Card>
        <h1 className="mb-6 text-2xl font-bold text-center">Sign in to {brandName}</h1>
        <LoginForm redirectPath={redirectPath} />
      </Card>
    </div>
  );
}
