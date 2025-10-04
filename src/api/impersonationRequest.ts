import useAxios from './index';

const useImpersonationRequest = () => {
  const { axiosInstance } = useAxios();

  const addImpersonation = async (orgId: string, destId: string) => {
    try {
      const response = await axiosInstance.put('impersonation/add', {
        orgId,
        destId
      });
      return response.data;
    } catch (error) {
      console.error('Error adding group:', error);
      return null;
    }
  };

  const getImpersonationList = async () => {
    try {
      const response = await axiosInstance.get('/impersonation');
      return response.data; // Return the fetched data
    } catch (error) {
      console.log('Error Getting Group', error);
      return null; // Return null in case of an error
    }
  };

  const getImpersonation = async (id: string) => {
    try {
      const response = await axiosInstance.get(`impersonation/${id}`);
      return response.data; // Return the fetched data
    } catch (error) {
      console.log('Error Getting Group', error);
      return null; // Return null in case of an error
    }
  };

  const updateImpersonation = async (
    groupId: string,
    groupName: string,
    groupOwner: string,
    inviteCode: string
  ) => {
    try {
      const response = await axiosInstance.put(`impersonation/${groupId}`, {
        groupName,
        groupOwner,
        inviteCode
      });
      return response.data;
    } catch (error) {
      console.error('Error adding group:', error);
      return null;
    }
  };

  const deleteImpersonation = async (id: string) => {
    try {
      const response = await axiosInstance.delete(`impersonation/${id}`);
      return response.data;
    } catch (error) {
      console.log('Error Getting Group', error);
      return null; // Return null in case of an error
    }
  };

  return {
    addImpersonation,
    getImpersonation,
    deleteImpersonation,
    getImpersonationList,
    updateImpersonation
  };
};
export default useImpersonationRequest;
