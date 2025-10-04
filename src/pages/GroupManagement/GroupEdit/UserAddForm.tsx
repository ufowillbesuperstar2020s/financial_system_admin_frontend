import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField
} from '@mui/material';
import { useGroupEdit } from './GroupEditProvider';

const UserAddForm = () => {
  const { selectedUserId, setSelectedUserId, addAvaliableUsers, addUser } =
    useGroupEdit();

  return (
    <Box mt={2} sx={{ display: 'flex', gap: 2 }}>
      <TextField
        value={selectedUserId}
        label="member"
        onChange={(e) => setSelectedUserId(e.target.value)}
      />
      <Button
        color="secondary"
        variant="outlined"
        onClick={() => addUser(selectedUserId)}
      >
        Add
      </Button>
    </Box>
  );
};

export default UserAddForm;
