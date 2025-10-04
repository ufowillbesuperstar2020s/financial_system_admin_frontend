import useAxios from './index';

const usersEndpoint = '/referral';
type OrderBy = 'count' | '7_days_volume' | 'total_volume';

const userReferralApi = () => {
  const { axiosInstance } = useAxios();

  const getReferrers = ({
    page,
    limit,
    orderBy,
    orderDir,
    searchByReferral,
    searchByUsername,
    searchByFullName
  }: {
    page: number;
    limit: number;
    orderBy?: OrderBy;
    orderDir?: 'asc' | 'desc';
    searchByReferral?: string;
    searchByUsername?: string;
    searchByFullName?: string;
  }) =>
    axiosInstance
      .get(`${usersEndpoint}/getReferrers`, {
        params: {
          page,
          limit,
          orderBy,
          orderDir,
          ...(searchByReferral ? { searchByReferral } : {}),
          ...(searchByUsername ? { searchByUsername } : {}),
          ...(searchByFullName ? { searchByFullName } : {})
        }
      })
      .then(({ data }) => data) // expects { data: [...], totalCounts: number }
      .catch((error) => {
        console.error('error:', error);
        return { data: [], totalCounts: 0 };
      });

  return { getReferrers };
};

export default userReferralApi;
