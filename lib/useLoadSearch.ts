import { useState } from 'react';

export interface Load {
  id: number;
  tag: string;
  lane: string;
  rate: string;
  equipment: string;
  pickup: string;
  score: string;
}

export function useLoadSearch() {
  const [results, setResults] = useState<Load[]>([]);
  const [loading, setLoading] = useState(false);

  async function search(origin = '', destination = '', equipment = '') {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (origin) params.append('origin', origin);
      if (destination) params.append('destination', destination);
      if (equipment) params.append('equipment', equipment);

      const res = await fetch(`/api/search?${params.toString()}`);
      const data = await res.json();
      setResults(data.loads);
    } finally {
      setLoading(false);
    }
  }

  return { results, loading, search };
}
