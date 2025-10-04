import { Helmet } from 'react-helmet-async';
import Header from 'src/components/Header';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import WalletTable from './walletbalance';
import { Grid, Container, Button, Box } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
const Dashboard = () => {
  return (
    <main>
      <Container maxWidth="xl">
        <Box mt={4}>
          <WalletTable />
        </Box>
      </Container>
    </main>
  );
};

export default Dashboard;
