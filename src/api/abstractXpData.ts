import useAxios from './index';

const PointApi = '/abstract_xp';

const abstractXpData = () => {
  const { axiosInstance } = useAxios();
  const pointRequest = (
    page: number,
    limit: number,
    includeCurrent?: boolean,
    exportCSV?: boolean
  ) =>
    axiosInstance
      .get(`${PointApi}/abstract_xp_data`, {
        params: {
          page,
          limit,
          includeCurrent,
          exportCSV
        }
      })
      .then(({ data }) => data)
      .catch((error) => {
        console.error('API Error:', error);
        throw error;
      });
  return {
    pointRequest,
  };
};

export default abstractXpData;