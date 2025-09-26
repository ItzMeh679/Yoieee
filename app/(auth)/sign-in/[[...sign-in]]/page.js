import { SignIn } from '@clerk/nextjs';

export default function SignInPage() {
  return (
    <div className="flex items-center justify-center min-h-screen px-6 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <SignIn />
    </div>
  );
}