import { Volumes } from 'src/pages/Dashboard/types';
import useAxios from './index';

const analyticsEndpoint = '/analytics';

const useAnalyticsRequests = () => {
  const { axiosInstance } = useAxios();

  const getLifetimeVolumeEth = (): Promise<Volumes> =>
    axiosInstance
      .get(`${analyticsEndpoint}/volume/total/eth`)
      .then(({ data }) => data.data)
      .catch(console.error);
  const getLifetimeVolumeSol = (): Promise<Volumes> =>
    axiosInstance
      .get(`${analyticsEndpoint}/volume/total/sol`)
      .then(({ data }) => data.data)
      .catch(console.error);
  const getVolumePerday = (date: number) =>
    axiosInstance
      .get(`${analyticsEndpoint}/volume/day`, { params: { date } })
      .then(({ data }) => data)
      .catch(console.error);

  return { getLifetimeVolumeEth, getLifetimeVolumeSol, getVolumePerday };
};

export default useAnalyticsRequests;
