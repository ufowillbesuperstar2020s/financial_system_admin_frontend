import { useState, useEffect } from 'react';

interface HolderClaimData {
  address: string;
  totalReward: string;
  totalClaimed: string;
  pendingClaim: string;
}
export const useClaimDataApi = () => {
  const [data, setData] = useState<HolderClaimData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);
  const fetchClaimData = async (search = '', page = 1, limit = 10) => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://xxx`
      );
      const result = await response.json();
      
      if (response.ok) {
        setData(result.data);
        setTotalCount(result.totalCount);
        return result;
      } else {
        throw new Error(result.message || 'Failed to fetch claim data');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setData([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    loading,
    error,
    totalCount,
    refetch: fetchClaimData
  };
};
