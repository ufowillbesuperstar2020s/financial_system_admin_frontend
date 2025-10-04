import { Container, Button } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';

import PageTitleWrapper from 'src/components/PageTitleWrapper';
import Header from 'src/components/Header';
import { NavLink as RouterLink } from 'react-router-dom';
import ImpersonationListTable from './ImpersonationsTable';

const ImpersonationView = () => {
  return (
    <main>
      {/* <PageTitleWrapper>
        <Header pageName="Impersonation List" />
      </PageTitleWrapper> */}
      <Container maxWidth="xl">
        <Button
          disableRipple
          component={RouterLink}
          to="/management/impersonation/add"
          startIcon={<AddCircleIcon />}
        >
          Impersonations Add
        </Button>
        <ImpersonationListTable />
      </Container>
    </main>
  );
};

export default ImpersonationView;
