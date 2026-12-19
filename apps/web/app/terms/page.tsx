import Link from 'next/link';

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Terms of Service</h1>
      <p className="text-gray-700 mb-4">
        This local web build is intended for development and manual testing. Public
        commercial terms should be finalized before opening Bubrolinguo to external users.
      </p>
      <p className="text-gray-700 mb-8">
        By using this local stack, you are validating product behavior, content, and API
        integration before deployment.
      </p>
      <Link href="/register" className="text-brand-primary font-semibold hover:underline">
        Back to registration
      </Link>
    </main>
  );
}
