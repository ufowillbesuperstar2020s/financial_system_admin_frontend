import useAxios from './index';
import { User } from 'src/models/user';

const usersEndpoint = '/users';

const useUserRequests = () => {
  const { axiosInstance } = useAxios();

  const getAllUsersRequest = async () => {
    try {
      const response = await axiosInstance.get(`${usersEndpoint}/getAllUsers`);
      return response.data;
    } catch (err) {
      console.log('error:', err);
      return [];
    }
  };

  const deleteUsersRequest = async (id: string) => {
    try {
      const response = await axiosInstance.delete(
        `${usersEndpoint}/delete/${id}`
      );
      return response.status;
    } catch (err) {
      console.log('error:', err);
      return false;
    }
  };

  const getTurnoverUser = (duration, limit, page, orderBy, orderDir, chainId) =>
    axiosInstance
      .get(`${usersEndpoint}/getTurnover`, {
        params: {
          duration,
          limit,
          page,
          orderBy,
          orderDir,
          chainId
        }
      })
      .then(({ data }) => data)
      .catch((error) => console.error('error', error));

  const getUsersRequest = (
    page,
    limit,
    searchByName,
    searchByReferral,
    orderBy,
    orderDir,
    groupName,
    alpha_user
  ) =>
    axiosInstance
      .get(`${usersEndpoint}/getUsers`, {
        params: {
          page,
          limit,
          searchByName,
          searchByReferral,
          orderBy,
          orderDir,
          groupName,
          ...(alpha_user ? { alpha_user: 'true' } : {})
        }
      })
      .then(({ data }) => data)
      .catch((error) => console.error('error', error));

  const getUserByIdRequest = (id: string) =>
    axiosInstance
      .get(`${usersEndpoint}/${id}`)
      .then(({ data: { data } }) => data)
      .catch((error) => console.error('error', error));

  const updateUserByIdRequest = (id: string, userData: User) =>
    axiosInstance
      .put(`${usersEndpoint}/${id}`, userData)
      .then(() => true)
      .catch((error) => {
        console.error('error:', error);
        return false;
      });

  return {
    getUsersRequest,
    getUserByIdRequest,
    updateUserByIdRequest,
    getAllUsersRequest,
    deleteUsersRequest,
    getTurnoverUser
  };
};

export default useUserRequests;
