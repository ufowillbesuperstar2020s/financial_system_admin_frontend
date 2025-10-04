import useAxios from './index';
import { useCallback } from 'react';
import { DominanceDataResponse } from 'src/pages/Dominance/type';

export const useDominanceApi = () => {
  const { axiosInstance } = useAxios();

  const fetchDominanceData = useCallback(async (params: {
    timeRange?: 'week' | 'month' | '3month';
    chain?: 'all' | 'solana' | 'ethereum' | 'avalanche' | 'blast' | 'base' | 'arbitrum' | 'bsc' | 'abstract' | 'hyperevm';
  }) => {
    try {
      const cleanedParams = Object.fromEntries(
        Object.entries(params).filter(([_, v]) => v != null)
      );
      
      const response = await axiosInstance.get<DominanceDataResponse>('/dominance/dominance-data', {
        params: cleanedParams
      });

      if (!response.data.status) {
        throw new Error(response.data.message || 'Failed to fetch dominance data');
      }

      return response.data.data;
    } catch (error) {
      console.error('api error:', error);
      throw error;
    }
  }, [axiosInstance]);

  return {
    fetchDominanceData
  };
};
