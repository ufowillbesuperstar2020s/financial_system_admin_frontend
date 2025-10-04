import { Helmet } from 'react-helmet-async';
import { Grid, Container, Card } from '@mui/material';

import PageTitleWrapper from 'src/components/PageTitleWrapper';
import Header from 'src/components/Header';
import AbstractXpTable from './abstractXp';

function AbstractXp() {
  return (
    <>
      <Helmet>
        <title>Point</title>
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
              <AbstractXpTable />
            </Card>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

export default AbstractXp;
