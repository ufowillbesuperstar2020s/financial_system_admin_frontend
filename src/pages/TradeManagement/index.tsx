import { Helmet } from 'react-helmet-async';
import { Grid, Container, Card } from '@mui/material';

import PageTitleWrapper from 'src/components/PageTitleWrapper';
import Header from 'src/components/Header';

import TradeManagementTable from './TradeManagementTable';

function TradeManagement() {
  return (
    <>
      <Helmet>
        <title>Trades</title>
      </Helmet>
      {/* <PageTitleWrapper>
        <Header pageName="Trades" />
      </PageTitleWrapper> */}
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
              <TradeManagementTable />
            </Card>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

export default TradeManagement;
