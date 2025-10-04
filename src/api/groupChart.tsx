import { useCallback } from 'react';
import useAxios from './index';

export interface GroupChartDataItem {
  date: string;
  groups: {
    [group_name: string]: string; 
  };
}

export interface GroupChartResponse {
  status: boolean;
  data: GroupChartDataItem[];
  message?: string;
}

export const useGroupChartApi = () => {
  const { axiosInstance } = useAxios();

  const fetchGroupChartData = useCallback(
    async (timeRange: '24h' | '72h' | 'week' | 'month' | '3month') => {
      try {
        const response = await axiosInstance.get<GroupChartResponse>(
          '/groupchart/group-chart',
          {
            params: { timeRange },
          }
        );

        if (!response.data.status) {
          throw new Error(response.data.message || 'Failed to fetch group chart data');
        }

        return response.data.data;
      } catch (error) {
        console.error('Group chart API error:', error);
        throw error;
      }
    },
    [axiosInstance]
  );

  return { fetchGroupChartData };
};