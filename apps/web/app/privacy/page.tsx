import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
      <p className="text-gray-700 mb-4">
        Bubrolinguo stores account, progress, lesson, vocabulary, streak, and achievement
        data so the local web app can provide a personalized learning experience.
      </p>
      <p className="text-gray-700 mb-8">
        Do not enter production personal data into a local development stack. Production
        privacy terms should be finalized before public launch.
      </p>
      <Link href="/register" className="text-brand-primary font-semibold hover:underline">
        Back to registration
      </Link>
    </main>
  );
}
