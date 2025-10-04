import { Grid, Container, Button, Box } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';

import PageTitleWrapper from 'src/components/PageTitleWrapper';
import Header from 'src/components/Header';
import { NavLink as RouterLink } from 'react-router-dom';
import GroupViewTable from './GroupViewTable';
import GroupChart from './GroupChart';

const GroupView = () => {
  return (
    <main>
      {/* <PageTitleWrapper>
        <Header pageName="Groups" />
      </PageTitleWrapper> */}
      <Container maxWidth="xl">
        <Button
          disableRipple
          component={RouterLink}
          to="/management/group/add"
          startIcon={<AddCircleIcon />}
        >
          Group Add
        </Button>
        <Box mt={4}>
          <GroupViewTable />
        </Box>
        <Box mt={6}>
          <GroupChart />
        </Box>
      </Container>
    </main>
  );
};

export default GroupView;
