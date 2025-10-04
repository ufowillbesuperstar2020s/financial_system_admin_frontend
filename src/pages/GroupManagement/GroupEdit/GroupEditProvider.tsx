import { createContext, useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router';
import useGroupRequests from 'src/api/groupRequests';
import useUserRequests from 'src/api/userRequests';
import { toast } from 'react-toastify';

// Create the context
const GroupEditContext = createContext(undefined);

// Provider component
const GroupEditProvider = ({ children }) => {
  const { id: groupId } = useParams();
  const [groupData, setGroupData] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const { getGroup, removeGroupUser, addGroupUser, updateGroup } =
    useGroupRequests();

  const [groupOwner, setGroupOwner] = useState('');
  const [groupName, setGroupName] = useState('');
  const [groupUsers, setGroupUsers] = useState([]);
  const [inviteCode, setInviteCode] = useState('');

  /*remove user in group*/
  const removeUser = async (id: string) => {
    const result = await removeGroupUser(groupData.group_id, id);
    if (result) {
      toast.success('removed!', {
        position: 'top-right',
        autoClose: 2000
      });
      refreshGroup();
    } else
      toast.error('failed!', {
        position: 'top-right',
        autoClose: 2000
      });
  };
  /*add user to group*/
  const addUser = async (id: string) => {
    const result = await addGroupUser(groupData.group_id, id);
    if (result.status) {
      toast.success('added!', {
        position: 'top-right',
        autoClose: 2000
      });
      refreshGroup();
    } else
      toast.error(`failed! ${result.message}`, {
        position: 'top-right',
        autoClose: 2000
      });
  };
  /*save group info*/
  const onSave = async () => {
    const result = await updateGroup(groupId, groupName, groupOwner, inviteCode);
    if (result.status) {
      toast.success(result.message, {
        position: 'top-right',
        autoClose: 2000
      });
    } else
      toast.error(result.message, {
        position: 'top-right',
        autoClose: 2000
      });
  };
  /*get group info and group members*/
  const refreshGroup = async () => {
    // Await the results of both promises
    const result = await getGroup(groupId);
    setGroupData(result.data);
  };

  useEffect(() => {
    refreshGroup();
  }, [groupId]);

  useEffect(() => {
    if (!groupData) return;
    setGroupName(groupData.group_name);
    setInviteCode(groupData.invite_code);
    setGroupOwner(groupData.group_owner);
    setGroupUsers(groupData.users);
  }, [groupData]);

  return (
    <GroupEditContext.Provider
      value={{
        groupId,
        groupData,
        setGroupData,
        selectedUserId,
        setSelectedUserId,
        removeUser,
        addUser,
        groupName,
        groupOwner,
        setGroupName,
        setGroupOwner,
        groupUsers,
        setGroupUsers,
        inviteCode,
        setInviteCode,
        onSave
      }}
    >
      {children}
    </GroupEditContext.Provider>
  );
};

// Custom hook to use the context
const useGroupEdit = () => {
  return useContext(GroupEditContext);
};

export { GroupEditProvider, useGroupEdit };
