import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow
} from '@mui/material';

import { User } from '../../../models/user';
import UserTableRow from './UserTableRow';
import { ChangeEvent, useState } from 'react';

const UsersTable: React.FC<{ data: User[] }> = ({ data }) => {
  const totalCount = data.length
  const [limit, setLimit] = useState(5)
  const [page, setPage] = useState(0)
  // Calculate the start and end index based on the current page and limit
  const startIndex = page * limit;
  const endIndex = startIndex + limit;
  // Select the users for the current page
  const users = data.slice(startIndex, endIndex);

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setPage(0);
    setLimit(parseInt(event.target.value, 10));
  };
  const handlePageChange = (event: any, newPage: number): void => {
    setPage(newPage);
  };
  return (
    <section style={{ minHeight: '400px', overflow: 'auto' }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell align={'center'} sx={{ width: '50px' }}>
              No
            </TableCell>
            <TableCell align={'center'}>User Name</TableCell>
            <TableCell align={'center'}>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users?.map((user, i) => (
            <UserTableRow key={i} rowData={user} index={i} />
          ))}
        </TableBody>
      </Table>
      <TablePagination
        component="div"
        count={totalCount}
        onPageChange={handlePageChange}
        onRowsPerPageChange={handleLimitChange}
        page={page}
        rowsPerPage={limit}
        rowsPerPageOptions={[5, 10, 25, 30]}
      />
    </section>
  );
};

export default UsersTable;
