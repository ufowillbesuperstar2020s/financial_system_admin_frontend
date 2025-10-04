import { Helmet } from 'react-helmet-async';
import { Grid, Container, Card } from '@mui/material';

import ReferrersTable from './ReferrersTable';

function displayReferrers() {
  return (
    <>
      <Helmet>
        <title>Referrers</title>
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
              <ReferrersTable />
            </Card>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

export default displayReferrers;
