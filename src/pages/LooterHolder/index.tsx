import { Helmet } from 'react-helmet-async';
import { Container, Grid, Card } from '@mui/material';
import ClaimBoard from './LooterClaimData';

function LooterClaimData() {
  return (
    <>
      <Helmet>
        <title>Claim Data</title>
      </Helmet>
      <Container maxWidth={false} sx={{ padding: 2 }}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <ClaimBoard />
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

export default LooterClaimData;