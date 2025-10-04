import useAxios from './index';
import { useCallback } from 'react';
import { VolumeDataResponse } from 'src/pages/Volume/volume';

export const useVolumeApi = () => {
  const { axiosInstance } = useAxios();

  const fetchVolumeData = useCallback(async (params: {
    timeRange?: '24h' | '72h' | 'week' | 'month' | '3month' | 'custom';
    chain?: 'all' | 'solana' | 'ethereum' | 'avalanche' | 'blast' | 'base' | 'arbitrum'| 'bsc' | 'abstract' | 'hyperevm';
    filterType?: 'referrer' | 'group' | 'user';
    filterValue?: string;
    viewBy?: 'volume' | 'transactions' | 'users';
    startDate?: string;
    endDate?: string;
  }) => {
    try {
      const cleanedParams = Object.fromEntries(
        Object.entries(params).filter(([_, v]) => v !== undefined && v !== '')
      );

      const viewBy = cleanedParams.viewBy;
      delete cleanedParams['viewBy'];

      const response = await axiosInstance.get<VolumeDataResponse>('/volume/' + (viewBy === 'volume' ? 'volume-data' : viewBy === 'transactions' ? 'transaction-data' : 'user-data'), {
        params: cleanedParams
      });

      if (!response.data.status) {
        throw new Error(response.data.message || 'Failed to fetch volume data');
      }

      return response.data.data;
    } catch (error) {
      console.error('api error:', error);
      throw error;
    }
  }, [axiosInstance]);

  return {
    fetchVolumeData
  };
};
