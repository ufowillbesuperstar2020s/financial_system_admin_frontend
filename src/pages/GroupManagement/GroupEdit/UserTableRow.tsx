import { Button, TableCell, TableRow } from '@mui/material';
import { User } from '../../../models/user';
import { useGroupEdit } from './GroupEditProvider';

const UserTableRow: React.FC<{ rowData: User; index: number }> = ({
  rowData,
  index
}) => {
  const { removeUser } = useGroupEdit();
  return (
    <TableRow>
      <TableCell align={'center'}>{index + 1}</TableCell>
      <TableCell align={'center'}>
        {rowData.username ? rowData.username : rowData.full_name}
      </TableCell>
      <TableCell align={'center'}>
        <Button onClick={() => removeUser(rowData.id)}>Remove</Button>
      </TableCell>
    </TableRow>
  );
};

export default UserTableRow;
