import { Button, Grid, TextField } from '@mui/material';
import { useState } from 'react';
import useGroupRequests from 'src/api/groupRequests';
import { useNavigate } from 'react-router-dom';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import { toast } from 'react-toastify';
import Header from 'src/components/Header';

const GroupAdd = () => {
  const [groupName, setGroupName] = useState('');
  const { addGroup } = useGroupRequests();
  const navigate = useNavigate();
  const onSave = async () => {
    try {
      if (!groupName) {
        toast.error('please enter group name', {
          position: 'top-right',
          autoClose: 2000
        });
        return;
      }
      const result = await addGroup(groupName);
      if (result.status) {
        toast.success(result.message, {
          position: 'top-right',
          autoClose: 2000
        });
        navigate('/management/group');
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
        <Header pageName="Groups" />
      </PageTitleWrapper>
      <Grid container justifyContent="center">
        <Grid
          container
          spacing={2}
          maxWidth={'40%'}
          alignItems="center"
          maxHeight={{ height: '400px' }}
        >
          <Grid item xs={3} sx={{ fontSize: '14px', color: 'white' }}>
            GroupName
          </Grid>
          <Grid item xs={5}>
            <TextField
              id="outlined-basic"
              size="small"
              fullWidth
              value={groupName}
              placeholder="enter group name"
              onChange={(e) => setGroupName(e.target.value)}
            />
          </Grid>
          <Grid item xs={4}>
            <Button onClick={onSave}>Save</Button>
          </Grid>
        </Grid>
      </Grid>
    </main>
  );
};

export default GroupAdd;
