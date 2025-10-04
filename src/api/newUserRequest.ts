import { useCallback } from 'react';
import useAxios from './index';

// export interface NewUserStats {
//   today: number;
//   yesterday: number;
//   last7days: number;
//   last30days: number;
//   last90days: number;
// }
export interface UserMetric {
  date: string;
  current: number;
  preceding: number;
}
// export interface UserStatsResponse {
//   status: boolean;
//   data: NewUserStats;
//   message?: string;
// }

export const newUser = () => {
  const { axiosInstance } = useAxios();

  const fetchGroupChartData = useCallback(
    async (timeRange: 'week' | 'month' | '3month') => {
      const response = await axiosInstance.get<{
        status: boolean;
        data: UserMetric[];
      }>('/userschart/newuser', {
        params: { timeRange },
      });

      if (!response.data.status) {
        throw new Error('Failed to fetch data');
      }

      return response.data.data;
    },
    [axiosInstance]
  );

  return { fetchGroupChartData };
};
