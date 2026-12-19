import Link from 'next/link';
import { Card } from '@/components/ui';

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <Card className="max-w-md w-full text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Password reset</h1>
        <p className="text-gray-600 mb-6">
          Password reset emails are not enabled in the local web build yet. For local testing,
          create a new account from the registration page.
        </p>
        <Link href="/login" className="text-brand-primary font-semibold hover:underline">
          Back to login
        </Link>
      </Card>
    </main>
  );
}
