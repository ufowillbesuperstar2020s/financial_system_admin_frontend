import { Grid, Table, TableBody, TableHead, TextField, TableRow, TableCell, Button } from '@mui/material';
import { useState } from 'react';
import useGroupRequests from 'src/api/groupRequests';
import { useNavigate } from 'react-router-dom';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import { toast } from 'react-toastify';
import Header from 'src/components/Header';
import useImpersonationRequest from 'src/api/impersonationRequest';

const ImpersonationAdd = () => {
  const { addImpersonation } = useImpersonationRequest();
  const [orgId, setOrgId] = useState('');
  const [destId, setDestId] = useState('');
  const { addGroup } = useGroupRequests();
  const navigate = useNavigate();
  const onSave = async () => {
    try {
      if (!orgId || !destId) {
        toast.error('please enter all field', {
          position: 'top-right',
          autoClose: 2000
        });
        return;
      }
      const result = await addImpersonation(orgId, destId);
      if (result.status) {
        toast.success(result.message, {
          position: 'top-right',
          autoClose: 2000
        });
        navigate('/management/impersonation');
      } else
        toast.error(result.message, {
          position: 'top-right',
          autoClose: 2000
        });
    } catch (error) {
      console.log('error', error);
    }
  };

  return (
    <main>
      <PageTitleWrapper>
        <Header pageName="Add Swtich Item" />
      </PageTitleWrapper>
      <Grid container justifyContent="center">
        <Grid
          container
          maxWidth={'40%'}
          alignItems="center"
          marginTop={10}
          gap={2}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Original Id</TableCell>
                <TableCell>Destiniation Id</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>
                  <TextField
                    id="outlined-basic"
                    size="small"
                    fullWidth
                    value={orgId}
                    placeholder="enter original id"
                    onChange={(e) => setOrgId(e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <TextField
                    id="outlined-basic"
                    size="small"
                    fullWidth
                    value={destId}
                    placeholder="enter destination id"
                    onChange={(e) => setDestId(e.target.value)}
                  />
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <Button fullWidth sx={{border: '1px solid #2f3744'}} onClick={onSave}> 
            Save
          </Button>
        </Grid>
      </Grid>
    </main>
  );
};

export default ImpersonationAdd;
