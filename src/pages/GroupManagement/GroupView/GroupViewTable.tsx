import { ChangeEvent, useEffect, useState } from 'react';
import LoadingOverlay from 'react-loading-overlay-ts';
import { toast } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Button,
  CardHeader,
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField
} from '@mui/material';
import useGroupRequests from 'src/api/groupRequests';
import { Group } from 'src/models/group';

const GroupViewTable = () => {
  const { getGroups, deleteGroup } = useGroupRequests();
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [loading, setLoading] = useState(true);
  const [groupData, setGroupData] = useState<Group[]>([]);
  const [totalCounts, setTotalCounts] = useState(0);
  const [filter, setFilter] = useState<string>('');
  const navigate = useNavigate();

  const refreshGroup = async () => {
    setLoading(true);
    try {
      const result = await getGroups(page, limit, filter);
      setGroupData(result.data);
      setTotalCounts(result.total);
    } catch {
      toast.error('Failed to get groups data.', {
        position: 'top-right',
        autoClose: 1500
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshGroup();
    return () => {
      setLoading(false);
    };
  }, [page, limit, filter]);

  const handlePageChange = (event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setPage(0);
    setLimit(parseInt(event.target.value, 10));
  };

  const handleEdit = (id: string) => {
    navigate(`/management/group/${id}`);
  };

  const handleDelete = async (id: string) => {
    const result = await deleteGroup(id);
    if (result.status) {
      await refreshGroup();
      const groupName = result.data.group_name;
      toast.success(
        <div>
          <span style={{ color: 'gray' }}>{groupName}</span> group deleted!
        </div>,
        {
          position: 'top-right',
          autoClose: 1500
        }
      );
    } else {
      toast.error('Failed to delete group data.', {
        position: 'top-right',
        autoClose: 1500
      });
    }
  };

  const getUsersLink = (groupName: string) => {
    const params = new URLSearchParams({
      page: '0',
      limit: '10',
      searchByName: '',
      searchByReferral: '',
      groupName: groupName,
      orderDir: 'desc'
    });
    return `/management/users?${params.toString()}`;
  };

  return (
    <Paper>
      <CardHeader
        action={
          <Box style={{ display: 'flex' }}>
            <TextField
              label="filter by group name"
              variant="outlined"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </Box>
        }
        title="Group List"
      />
      <Divider />
      <TableContainer>
        <LoadingOverlay
          active={loading}
          spinner
          styles={{
            wrapper: (base) => ({
              ...base,
              width: '100%'
            })
          }}
        >
          <Table sx={{ overflowX: 'auto', width: '100%' }}>
            <TableHead style={{ height: '80px', width: '100%' }}>
              <TableRow style={{ width: '100%' }}>
                <TableCell style={{ width: '100px' }} align="center">
                  No
                </TableCell>
                <TableCell style={{ width: '400px' }} align="center">
                  Group Name
                </TableCell>
                <TableCell style={{ width: '300px' }} align="center">
                  Action
                </TableCell>
                <TableCell style={{ width: '150px' }} align="center">
                  Users
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {groupData?.map((group, index) => (
                <TableRow hover key={`row-${group.id}`}>
                  <TableCell align="center">
                    {page * limit + index + 1}
                  </TableCell>
                  <TableCell align="center">{group.group_name}</TableCell>
                  <TableCell align="center">
                    <Button onClick={() => handleEdit(group.id)}>Edit</Button>
                    <Button onClick={() => handleDelete(group.id)}>Delete</Button>
                  </TableCell>
                  <TableCell align="center">
                    <Link
                      to={getUsersLink(group.group_name)}
                      style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                      {group.user_count}
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </LoadingOverlay>
      </TableContainer>
      <Box
        p={2}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end'
        }}
      >
        <TablePagination
          component="div"
          count={totalCounts}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleLimitChange}
          page={page}
          rowsPerPage={limit}
          rowsPerPageOptions={[5, 10, 25, 30]}
        />
      </Box>
    </Paper>
  );
};

export default GroupViewTable;