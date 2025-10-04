import { 
  TimeRange, 
  Chain, 
  DominanceDataPoint, 
} from './type';
import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Grid, 
  Box, 
  Button, 
  MenuItem, 
  Select, 
  FormControl, 
  InputLabel,
  CircularProgress,
  Snackbar,
  Alert
} from '@mui/material';
import { TextField } from '@mui/material';
import LifetimeDominance from './charts';
import { useDominanceApi } from 'src/api/dominanceApi';
import { useSearchParams } from 'react-router-dom';

const timeRangeOptions: { value: TimeRange; label: string }[] = [
  { value: 'week', label: 'Last Week' },
  { value: 'month', label: 'Last Month' },
  { value: '3month', label: 'Last 3 Months' },
];

const chainOptions: { value: Chain; label: string }[] = [
  { value: 'all', label: 'All Chains' },
  { value: 'ethereum', label: 'Ethereum' },
  { value: 'solana', label: 'Solana' },
  { value: 'avalanche', label: 'Avalanche' },
  { value: 'blast', label: 'Blast' },
  { value: 'base', label: 'Base' },
  { value: 'arbitrum', label: 'Arbitrum' },
  { value: 'bsc', label: 'BSC' },
  { value: 'abstract', label: 'Abstract' }
  , { value: 'hyperevm', label: 'HyperEVM' }
];
const Dashboard = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [timeRange, setTimeRange] = useState<TimeRange>(
    (searchParams.get('timeRange') as TimeRange) || 'week'
  );
  const [chain, setChain] = useState<Chain>(
    (searchParams.get('chain') as Chain) || 'all'
  );
  const [dominanceData, setDominanceData] = useState<DominanceDataPoint[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [scaleFactor, setScaleFactor] = useState<number>(() => {
    const sf = parseFloat(searchParams.get('scaleFactor') || '');
    return !isNaN(sf) && sf > 0 ? sf : 1;
  });
  const { fetchDominanceData } = useDominanceApi();
  const handleScaleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
  
    if (value === '') {
      setScaleFactor(NaN);
      return;
    }
  
    const parsed = parseFloat(value);
    if (!isNaN(parsed) && parsed > 0) {
      setScaleFactor(parsed);
    }
  };
  const syncURL = () => {
    const params: Record<string, string> = {
      timeRange,
      chain,
      scaleFactor: scaleFactor.toString()
    };
    setSearchParams(params);
  };
  const loadData = async () => {
    setLoading(true);
    setError('');
    setDominanceData([]);

    try {
      const params = { timeRange, chain };
      const data = await fetchDominanceData(params);
      setDominanceData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dominance data');
      setSnackbarOpen(true);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    syncURL();
    loadData();
  }, [timeRange, chain]);
  useEffect(() => {
    syncURL(); 
  }, [scaleFactor]);
  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      {/* <Helmet>
        <title>Dominance Chart</title>
      </Helmet> */}
      {/* <PageTitleWrapper>
        <Header pageName="Dominance Chart" />
      </PageTitleWrapper> */}
      <Container maxWidth="xl">
        <Snackbar open={snackbarOpen} autoHideDuration={6000} onClose={handleCloseSnackbar}>
          <Alert severity="error" onClose={handleCloseSnackbar}>{error}</Alert>
        </Snackbar>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Time Range</InputLabel>
              <Select
                value={timeRange}
                label="Time Range"
                onChange={(e) => setTimeRange(e.target.value as TimeRange)}
              >
                {timeRangeOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Chain</InputLabel>
              <Select
                value={chain}
                label="Chain"
                onChange={(e) => setChain(e.target.value as Chain)}
              >
                {chainOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
          <TextField
             fullWidth
            label="Scale Factor (n)"
             type="number"
             value={isNaN(scaleFactor) ? '' : scaleFactor}
             onChange={handleScaleChange}
             onBlur={() => {
            if (isNaN(scaleFactor) || scaleFactor <= 0) {
             setScaleFactor(1);
           }
           }}
           inputProps={{ min: 1, step: 1 }}
            />

          </Grid>
          <Grid item xs={12} md={3}>
            <Button
              variant="contained"
              fullWidth
              sx={{ height: '56px' }}
              onClick={loadData}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : 'Apply Filters'}
            </Button>
          </Grid>


        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12}>
            <LifetimeDominance
              data={dominanceData}
              loading={loading}
              chain={chain}
              timeRange={timeRange}
              scaleFactor={scaleFactor}
            />
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default Dashboard;