import { Box, Button, FormControl, Grid, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';
import Header from 'src/components/Header';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import { useGroupEdit } from './GroupEditProvider';
import UserAddForm from './UserAddForm';
import UsersTable from './UsersTable';

const GroupEditPage = () => {
  const {
    groupName,
    groupOwner,
    setGroupName,
    inviteCode,
    setInviteCode,
    onSave,
    groupUsers,
    setGroupOwner
  } = useGroupEdit();
  return (
    <main>
      <PageTitleWrapper>
        <Header pageName="Groups" />
      </PageTitleWrapper>
      <Grid container spacing={3}>
        <Grid item xs={4}
          container
          direction={'column'}
          sx={{ gap: 2, position: 'relative' }}
        >
          <Typography variant="h4" ml={4} mb={2}>
            Group Info
          </Typography>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Typography variant="h5" width={'150px'} paddingLeft={'20px'}>
              Group Name
            </Typography>
            <TextField
              id="outlined-required"
              value={groupName}
              label="group name"
              onChange={(e) => setGroupName(e.target.value)}
            />
          </Box>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Typography variant="h5" width={'150px'} paddingLeft={'20px'}>
              Invite Code
            </Typography>
            <TextField
              id="outlined-required"
              value={inviteCode}
              label="invite code"
              onChange={(e) => setInviteCode(e.target.value)}
              sx={{ flexGrow: 1 }}
            />
          </Box>
          <Box sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <Typography variant="h5" width={'150px'} paddingLeft={'20px'}>
              Group Owner
            </Typography>
            <TextField
              id="outlined-required"
              value={groupOwner}
              label="group owner"
              onChange={(e) => setGroupOwner(e.target.value)}
            />
          </Box>
          <Box mt={2} pl={4} sx={{ position: 'absolute', bottom: 0 }}>
            <Button color="secondary" variant="outlined" onClick={onSave}>
              Save
            </Button>
          </Box>
        </Grid>
        <Grid item xs={8}>
          <Typography variant="h4" mb={4}>
            Group Members
          </Typography>
          <UsersTable data={groupUsers} />
          <UserAddForm />
        </Grid>
      </Grid>
    </main>
  );
};

export default GroupEditPage;
