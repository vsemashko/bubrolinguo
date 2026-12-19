'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getDashboardData, getLeaderboard } from '@/services/progress.service';
import { getVocabularyStats } from '@/services/vocabulary.service';
import { Card, Button } from '@/components/ui';

type DashboardState = {
  displayName: string;
  currentLevel: string;
  totalXp: number;
  lessonsCompleted: number;
  vocabularyLearned: number;
  currentStreak: number;
  wordsToReview: number;
};

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState<DashboardState | null>(null);
  const [rank, setRank] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      setError(null);

      const [dashboardResponse, vocabularyResponse, leaderboardResponse]: any[] = await Promise.all([
        getDashboardData(),
        getVocabularyStats(),
        getLeaderboard({ timeframe: 'alltime', limit: 50 }),
      ]);

      if (!dashboardResponse.success || !dashboardResponse.data) {
        setError(dashboardResponse.error?.message || 'Failed to load dashboard');
        setLoading(false);
        return;
      }

      const data: any = dashboardResponse.data;
      const vocabulary = vocabularyResponse.success ? vocabularyResponse.data?.stats : null;
      const leaderboard = leaderboardResponse.success ? leaderboardResponse.data?.leaderboard ?? [] : [];
      const userId = data.user?.id;
      const currentRank = leaderboard.find((entry: any) => entry.userId === userId)?.rank ?? null;

      setDashboard({
        displayName: data.user?.displayName ?? 'Learner',
        currentLevel: data.user?.currentLevel ?? data.stats?.currentLevel ?? 'A1',
        totalXp: data.user?.totalXp ?? data.stats?.totalXp ?? 0,
        lessonsCompleted: data.stats?.lessonsCompleted ?? 0,
        vocabularyLearned: data.stats?.vocabularyLearned ?? vocabulary?.masteredWords ?? 0,
        currentStreak: data.user?.streakCount ?? data.stats?.currentStreak ?? 0,
        wordsToReview: data.stats?.wordsToReview ?? vocabulary?.wordsReviewDueToday ?? 0,
      });
      setRank(currentRank);
      setLoading(false);
    }

    loadDashboard().catch((loadError) => {
      setError(loadError instanceof Error ? loadError.message : 'Failed to load dashboard');
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <div className="max-w-6xl mx-auto p-6 text-gray-600">Loading dashboard...</div>;
  }

  if (error || !dashboard) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <Card className="border-red-200 bg-red-50">
          <p className="text-red-700">{error || 'Dashboard unavailable'}</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {dashboard.displayName}
        </h1>
        <p className="text-gray-600">Your local web app is connected to the API.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Metric label="Total XP" value={dashboard.totalXp.toLocaleString()} />
        <Metric label="Level" value={dashboard.currentLevel} />
        <Metric label="Lessons" value={dashboard.lessonsCompleted} />
        <Metric label="Streak" value={`${dashboard.currentStreak} days`} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <h2 className="font-semibold text-gray-900 mb-2">Continue learning</h2>
          <p className="text-sm text-gray-600 mb-4">Pick up the next available Polish lesson.</p>
          <Link href="/lessons"><Button>Open Lessons</Button></Link>
        </Card>
        <Card>
          <h2 className="font-semibold text-gray-900 mb-2">Vocabulary review</h2>
          <p className="text-sm text-gray-600 mb-4">{dashboard.wordsToReview} words are due.</p>
          <Link href="/vocabulary/review"><Button variant="secondary">Review Words</Button></Link>
        </Card>
        <Card>
          <h2 className="font-semibold text-gray-900 mb-2">Leaderboard</h2>
          <p className="text-sm text-gray-600 mb-4">
            {rank ? `You are currently ranked #${rank}.` : 'Earn XP to enter the leaderboard.'}
          </p>
          <Link href="/leaderboard"><Button variant="secondary">View Rankings</Button></Link>
        </Card>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <Card>
      <div className="text-sm text-gray-600 mb-1">{label}</div>
      <div className="text-3xl font-bold text-gray-900">{value}</div>
    </Card>
  );
}
