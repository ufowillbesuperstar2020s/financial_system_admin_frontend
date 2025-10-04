import { 
  TimeRange, 
  Chain, 
  FilterType, 
  VolumeDataPoint,
} from './volume';
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams } from 'react-router-dom';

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
  Typography,
  Snackbar,
  Alert,
  TextField
} from '@mui/material';
import Header from 'src/components/Header';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import LifetimeVolume from './charts/LifetimeVolume';
import { useVolumeApi } from 'src/api/volumeApi';
import { DatePicker } from '@mui/lab';

const timeRangeOptions: { value: TimeRange; label: string }[] = [
  { value: 'week', label: 'Last Week' },
  { value: 'month', label: 'Last Month' },
  { value: '3month', label: 'Last 3 Month' },
  { value: '24h', label: 'Last 24 Hours' },
  { value: '72h', label: 'Last 72 Hours' },
  { value: 'custom', label: 'Custom Range' }
];

const chainOptions: { value: Chain; label: string }[] = [
  { value: 'all', label: 'All Chains' },
  { value: 'ethereum', label: 'Ethereum' },
  { value: 'solana', label: 'Solana' },
  { value: 'avalanche', label: 'Avalanche' },
  { value: 'blast', label: 'Blast' },
  { value: 'base', label: 'Base' },
  { value: 'arbitrum', label: 'Arbitrum' },
  // { value: 'ftm', label: 'Fantom' },
  // { value: 'sep', label: 'Sepolia' },
  { value: 'abstract', label: 'Abstract' },
  // { value: 'ber', label: 'Berachain' },
  { value: 'bsc', label: 'BSC' },
  { value: 'hyperevm', label: 'HyperEVM' }
];
type ViewBy = 'volume' | 'transactions' | 'users';
const viewByOptions: { value: ViewBy; label: string }[] = [
  { value: 'volume', label: 'Volume' },
  { value: 'transactions', label: 'Transactions' },
  { value: 'users', label: 'Users' }
];

const filterTypeOptions: { value: FilterType | ''; label: string }[] = [
  { value: '', label: 'None' },
  { value: 'referrer', label: 'Referrer' },
  { value: 'group', label: 'Group' },
  { value: 'user', label: 'User' }
];

const Dashboard = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [viewBy, setViewBy] = useState<ViewBy>(
    (searchParams.get('viewBy') as ViewBy) || 'volume'
  );  
  const [timeRange, setTimeRange] = useState<TimeRange>(
    (searchParams.get('timeRange') as TimeRange) || 'week'
  );
  const [chain, setChain] = useState<Chain>(
    (searchParams.get('chain') as Chain) || 'all'
  );
  const [filterType, setFilterType] = useState<FilterType | ''>(
    (searchParams.get('filterType') as FilterType) || ''
  );
  const [filterValue, setFilterValue] = useState(
    searchParams.get('filterValue') || ''
  );
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const syncURL = () => {
    const params: Record<string, string> = {
      viewBy,
      timeRange,
      chain
    };

    if (filterType) params.filterType = filterType;
    if (filterValue) params.filterValue = filterValue;
    if (timeRange === 'custom' && startDate) params.startDate = startDate.toISOString();
    if (timeRange === 'custom' && endDate) params.endDate = endDate.toISOString();
    setSearchParams(params);
  };
  const [chartData, setChartData] = useState<VolumeDataPoint[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const { fetchVolumeData } = useVolumeApi();

  const loadData = async () => {
    if (filterType && !filterValue) {
      setError('Please enter a filter value');
      setSnackbarOpen(true);
      return;
    }
    if (timeRange === 'custom' && (!startDate || !endDate)) {
      setError('Please select both start and end dates');
      setSnackbarOpen(true);
      return;
    }
    setLoading(true);
    setError('');
    setChartData([]);

    try {
      const params = {
        timeRange,
        chain,
        viewBy,
        ...(filterType && filterValue && { 
          filterType,
          filterValue: filterValue.trim() 
        }),
        ...(timeRange === 'custom' && {
          startDate: startDate?.toISOString().split('T')[0],
          endDate: endDate?.toISOString().split('T')[0]
        })
      };

      const data = await fetchVolumeData(params);
      setChartData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load volume data');
      setSnackbarOpen(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    syncURL();
    loadData();
  }, [timeRange, chain, viewBy, filterType, filterValue,  startDate, endDate]);

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      {/* <Helmet>
        <title>Volume Chart</title>
      </Helmet>
      <PageTitleWrapper>
        <Header pageName="Volume Chart" />
      </PageTitleWrapper> */}
      <Container maxWidth="xl">
        <Snackbar open={snackbarOpen} autoHideDuration={6000} onClose={handleCloseSnackbar}>
          <Alert severity="error" onClose={handleCloseSnackbar}>{error}</Alert>
        </Snackbar>

        <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={2}>
<FormControl fullWidth>
  <InputLabel>View By</InputLabel>
  <Select
    value={viewBy}
    label="View By"
    onChange={(e) => setViewBy(e.target.value as ViewBy)}
  >
    {viewByOptions.map((option) => (
      <MenuItem key={option.value} value={option.value}>
        {option.label}
      </MenuItem>
    ))}
  </Select>
</FormControl>
</Grid>
<Grid item xs={12} md={2}>
              <FormControl fullWidth>
                <InputLabel>Time Range</InputLabel>
                <Select
                  value={timeRange}
                  label="Time Range"
                  onChange={(e) => {
                    setTimeRange(e.target.value as TimeRange);
                    if (e.target.value !== 'custom') {
                      setStartDate(null);
                      setEndDate(null);
                    }
                  }}
                >
                  {timeRangeOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {timeRange === 'custom' && (
              <>
                <Grid item xs={12} md={2}>
                  <DatePicker
                    label="Start Date"
                    value={startDate}
                    onChange={(newValue) => setStartDate(newValue)}
                    maxDate={endDate || new Date()}
                    renderInput={(params) => <TextField {...params} fullWidth />}
                  />
                </Grid>
                <Grid item xs={12} md={2}>
                  <DatePicker
                    label="End Date"
                    value={endDate}
                    onChange={(newValue) => setEndDate(newValue)}
                    minDate={startDate}
                    maxDate={new Date()}
                    renderInput={(params) => <TextField {...params} fullWidth />}
                  />
                </Grid>
              </>
            )}

            <Grid item xs={12} md={2}>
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

            <Grid item xs={12} md={2}>
              <FormControl fullWidth>
                <InputLabel>Filter By</InputLabel>
                <Select
                  value={filterType}
                  label="Filter By"
                  onChange={(e) => {
                    setFilterType(e.target.value as FilterType | '');
                    setFilterValue('');
                  }}
                >
                  {filterTypeOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={2}>
              <TextField
                fullWidth
                label="Filter Value"
                value={filterValue}
                onChange={(e) => setFilterValue(e.target.value)}
                disabled={!filterType}
              />
            </Grid>

            <Grid item xs={12} md={2}>
              <Button 
                variant="contained" 
                fullWidth 
                sx={{ height: '56px' }}
                onClick={loadData}
                disabled={
                  (filterType && !filterValue) || 
                  loading || 
                  (timeRange === 'custom' && (!startDate || !endDate))
                }
              >
                {loading ? <CircularProgress size={24} /> : 'Apply Filters'}
              </Button>
            </Grid>
          </Grid>

          <Grid container spacing={3}>
            <Grid item xs={12}>
              <LifetimeVolume 
                data={chartData} 
                loading={loading}
                chain={chain}
                timeRange={timeRange}
                viewBy={viewBy}
              />
            </Grid>
          </Grid>
        </Container>
    </>
  );
};

export default Dashboard;