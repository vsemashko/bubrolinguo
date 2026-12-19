'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getReviewQueue, submitReviewResults } from '@/services/vocabulary.service';
import { ReviewResult, VocabularyWithUserProgress } from '@/types/vocabulary';
import { VocabularyReview } from '@/components/vocabulary/VocabularyReview';
import { VocabularyReviewComplete } from '@/components/vocabulary/VocabularyReviewComplete';
import { Card } from '@/components/ui';

export default function VocabularyReviewPage() {
  const router = useRouter();
  const [words, setWords] = useState<VocabularyWithUserProgress[]>([]);
  const [results, setResults] = useState<ReviewResult[] | null>(null);
  const [startedAt] = useState(Date.now());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadReviewQueue() {
      setLoading(true);
      setError(null);
      const response: any = await getReviewQueue(10);
      if (response.success && response.data) {
        setWords(response.data.reviewQueue);
      } else {
        setError(response.error?.message || 'Failed to load vocabulary review');
      }
      setLoading(false);
    }

    loadReviewQueue().catch((loadError) => {
      setError(loadError instanceof Error ? loadError.message : 'Failed to load vocabulary review');
      setLoading(false);
    });
  }, []);

  const handleComplete = async (reviewResults: ReviewResult[]) => {
    const response: any = await submitReviewResults(reviewResults);
    if (!response.success) {
      setError(response.error?.message || 'Failed to submit review');
      return;
    }
    setResults(reviewResults);
  };

  if (loading) {
    return <div className="max-w-4xl mx-auto p-6 text-gray-600">Loading vocabulary...</div>;
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="border-red-200 bg-red-50 text-red-700">{error}</Card>
      </div>
    );
  }

  if (results) {
    return (
      <VocabularyReviewComplete
        results={results}
        totalTime={Math.floor((Date.now() - startedAt) / 1000)}
        language="en"
        onContinue={() => router.push('/dashboard')}
      />
    );
  }

  if (words.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">No words due today</h1>
          <p className="text-gray-600">Complete lessons to add vocabulary to your review queue.</p>
        </Card>
      </div>
    );
  }

  return (
    <VocabularyReview
      words={words}
      language="en"
      onComplete={handleComplete}
      onExit={() => router.push('/dashboard')}
    />
  );
}
