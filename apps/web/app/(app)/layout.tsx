import Navigation from '@/components/Navigation';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <Navigation />
      <main className="min-h-screen bg-gray-50">
        {children}
      </main>
    </ProtectedRoute>
  );
}
