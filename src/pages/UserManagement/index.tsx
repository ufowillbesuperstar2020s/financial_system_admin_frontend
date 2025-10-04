import { Helmet } from 'react-helmet-async';
import { Grid, Container, Card } from '@mui/material';

import UsersManagementTable from './UsersManagementTable';

function UserManagement() {
  return (
    <>
      <Helmet>
        <title>Users</title>
      </Helmet>
      <Container maxWidth="xl">
        <Grid
          container
          direction="row"
          justifyContent="center"
          alignItems="stretch"
          spacing={3}
        >
          <Grid item xs={12}>
            <Card>
              <UsersManagementTable />
            </Card>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

export default UserManagement;
