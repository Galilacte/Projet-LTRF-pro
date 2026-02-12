'use client';

import { useEffect, useState } from 'react';
import { getTest } from '@/lib/api';

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await getTest();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erreur API');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <main className="p-10"><h1>Chargement...</h1></main>;
  if (error) return <main className="p-10"><h1>Erreur: {error}</h1></main>;

  return (
    <main className="p-10">
      <h1>{data?.message || 'Pas de message'}</h1>
    </main>
  );
}

