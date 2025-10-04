import { useEffect, useState } from 'react';
import LoadingOverlay from 'react-loading-overlay-ts';
import { toast } from 'react-toastify';
import {
  Button,
  CardHeader,
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import useImpersonationRequest from 'src/api/impersonationRequest';

const ImpersonationsTable = () => {
  const { getImpersonationList, deleteImpersonation } = useImpersonationRequest();
  const [loading, setLoading] = useState(true);
  const [ImpersonationList, setImpersonationList] = useState([]);

  const refreshList = async () => {
    setLoading(true);
    try {
      const result = await getImpersonationList();
      setImpersonationList(result.data);
    } catch {
      toast.error('Failed to get groups data.', {
        position: 'top-right',
        autoClose: 1500
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=>{
    refreshList()
  }, [])

  const handleDelete = async (id: string) => {
    const result = await deleteImpersonation(id);
    if (result.status) {
      await refreshList();
      const userId = result.data.user_id;
      toast.success(
        <div>
          <span style={{ color: 'gray' }}>{userId}</span> user deleted!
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
  return (
    <Paper>
      <CardHeader title="Impersonations List"/>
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
                <TableCell style={{ width: '500px' }} align="center">
                  User Id
                </TableCell>
                <TableCell style={{ width: '500px' }} align="center">
                  Destination UserId
                </TableCell>
                <TableCell style={{ width: '300px' }} align="center">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {ImpersonationList?.map((Impersonation, index) => (
                <TableRow hover key={`row-${Impersonation.id}`}>
                  <TableCell align="center">
                    {index + 1}
                  </TableCell>
                  <TableCell align="center">{Impersonation.user_id}</TableCell>
                  <TableCell align="center">{Impersonation.dest_id}</TableCell>
                  <TableCell align="center">
                    <Button onClick={() => handleDelete(Impersonation.id)}>
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </LoadingOverlay>
      </TableContainer>
    </Paper>
  );
};

export default ImpersonationsTable;
