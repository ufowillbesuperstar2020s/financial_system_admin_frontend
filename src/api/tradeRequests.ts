import useAxios from './index';

const tradesEndpoint = '/trades';

const useTradeRequests = () => {
  const { axiosInstance } = useAxios();

  const getTradesRequest = (page: number, limit: number, filters: Record<string, string>) =>
    axiosInstance
      .get(`${tradesEndpoint}`, { params: { page, limit, ...filters } })
      .then((response) => response.data)
      .catch((error) => {
        console.error('error', error);
        throw error;
      });

  return { getTradesRequest };
};

export default useTradeRequests;
