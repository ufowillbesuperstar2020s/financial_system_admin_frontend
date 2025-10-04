import useAxios from './index';

const useGroupRequests = () => {
  const { axiosInstance } = useAxios();

  const addGroup = async (groupName: string) => {
    try {
      const response = await axiosInstance.put('group/add', {
        groupName
      });
      return response.data;
    } catch (error) {
      console.error('Error adding group:', error);
      return null;
    }
  };

  const getGroups = async (page: number, limit: number, filter?: string) => {
    try {
      const response = await axiosInstance.get('/group', {
        params: {
          page,
          limit,
          filter
        }
      });
      return response.data; // Return the fetched data
    } catch (error) {
      console.log('Error Getting Group', error);
      return null; // Return null in case of an error
    }
  };

  const getGroup = async (id: string) => {
    try {
      const response = await axiosInstance.get(`group/${id}`);
      return response.data; // Return the fetched data
    } catch (error) {
      console.log('Error Getting Group', error);
      return null; // Return null in case of an error
    }
  };

  const updateGroup = async (
    groupId: string,
    groupName: string,
    groupOwner: string,
    inviteCode: string
  ) => {
    try {
      const response = await axiosInstance.put(`group/${groupId}`, {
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

  const deleteGroup = async (id: string) => {
    try {
      const response = await axiosInstance.delete(`group/${id}`);
      return response.data;
    } catch (error) {
      console.log('Error Getting Group', error);
      return null; // Return null in case of an error
    }
  };

  const removeGroupUser = async (groupId: string, userId: string) => {
    try {
      await axiosInstance.post(`group/deleteGroupUser`, {
        groupId,
        userId
      });
      return true;
    } catch (err) {
      console.log('error:', err);
      return false;
    }
  };

  const addGroupUser = async (groupId: string, userId: string) => {
    try {
      const response = await axiosInstance.post(`group/addGroupUser`, {
        groupId,
        userId
      });
      return response.data;
    } catch (err) {
      console.log('error:', err);
      return {
        status: false,
        message: 'connection error'
      };
    }
  };

  return {
    addGroup,
    getGroup,
    deleteGroup,
    removeGroupUser,
    getGroups,
    addGroupUser,
    updateGroup
  };
};
export default useGroupRequests;
