import {
  Box,
  Button,
  Card,
  IconButton,
  InputAdornment,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
  Link
} from '@mui/material';
import { ChangeEvent, useEffect, useState } from 'react';
import LoadingOverlay from 'react-loading-overlay-ts';
import { useSearchParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import { ExpandLess, ExpandMore, Remove, SearchTwoTone } from '@mui/icons-material';
import { toast } from 'react-toastify';
import userReferralApi from 'src/api/userReferralApi';

const ReferrersTable = () => {
  const { getReferrers } = userReferralApi();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialPage = parseInt(searchParams.get('page') || '0');
  const initialLimit = parseInt(searchParams.get('limit') || '10');
  const initialOrderBy = (searchParams.get('orderBy') as
    | 'count'
    | '7_days_volume'
    | 'total_volume'
    | undefined);
  const initialOrderDir = (searchParams.get('orderDir') as 'asc' | 'desc') || 'desc';
  const initialId = searchParams.get('searchByReferral') || '';
  const initialUsername = searchParams.get('searchByUsername') || '';
  const initialFullName = searchParams.get('searchByFullName') || '';

  const [idInput, setIdInput] = useState<string>(initialId);
  const [usernameInput, setUsernameInput] = useState<string>(initialUsername);
  const [fullNameInput, setFullNameInput] = useState<string>(initialFullName);

  const [appliedId, setAppliedId] = useState<string>(initialId);
  const [appliedUsername, setAppliedUsername] = useState<string>(initialUsername);
  const [appliedFullName, setAppliedFullName] = useState<string>(initialFullName);

  const [page, setPage] = useState<number>(initialPage);
  const [gotoPage, setGotoPage] = useState<string>((initialPage + 1).toString());
  const [limit, setLimit] = useState<number>(initialLimit);
  const [orderBy, setOrderBy] = useState<
    'count' | '7_days_volume' | 'total_volume' | undefined
  >(initialOrderBy);
  const [orderDir, setOrderDir] = useState<'asc' | 'desc'>(initialOrderDir);

  const [userReferrals, setUserReferrals] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [totalCount, setTotalCount] = useState<number>(0);

  const syncURL = () => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...(orderBy ? { orderBy } : {}),
      orderDir
    });

    if (appliedId) params.set('searchByReferral', appliedId); else params.delete('searchByReferral');
    if (appliedUsername) params.set('searchByUsername', appliedUsername); else params.delete('searchByUsername');
    if (appliedFullName) params.set('searchByFullName', appliedFullName); else params.delete('searchByFullName');

    setSearchParams(params);
  };

  const onSortBy = (newOrderBy: typeof orderBy) => {
    if (orderBy === newOrderBy) {
      setOrderDir(orderDir === 'asc' ? 'desc' : 'asc');
    } else {
      setOrderBy(newOrderBy);
      setOrderDir('desc');
    }
  };

  const refreshTable = async () => {
    try {
      setLoading(true);
      const { data, totalCount } = await getReferrers({
        page,
        limit,
        orderBy: orderBy || undefined,
        orderDir,
        searchByReferral: appliedId || undefined,
        searchByUsername: appliedUsername || undefined,
        searchByFullName: appliedFullName || undefined
      });
      setUserReferrals(data || []);
      setTotalCount(totalCount || 0);
    } catch (error) {
      console.error(error);
      toast.error('Failed to load user referrals.', {
        position: 'top-right',
        autoClose: 1500
      });
    } finally {
      setLoading(false);
    }
    setGotoPage((page + 1).toString());
  };

  const searchById = () => {
    setAppliedId(idInput.trim());
    setAppliedUsername('');
    setAppliedFullName('');
    setPage(0);
  };
  const searchByUsername = () => {
    setAppliedId('');
    setAppliedUsername(usernameInput.trim());
    setAppliedFullName('');
    setPage(0);
  };
  const searchByFullName = () => {
    setAppliedId('');
    setAppliedUsername('');
    setAppliedFullName(fullNameInput.trim());
    setPage(0);
  };
  const clearFilters = () => {
    setIdInput('');
    setUsernameInput('');
    setFullNameInput('');
    setAppliedId('');
    setAppliedUsername('');
    setAppliedFullName('');
    setPage(0);
  };

  useEffect(() => {
    syncURL();
    refreshTable();
  }, [page, limit, orderBy, orderDir, appliedId, appliedUsername, appliedFullName]);

  const handlePageChange = (_: any, newPage: number) => setPage(newPage);
  const handleLimitChange = (e: ChangeEvent<HTMLInputElement>) => {
    setLimit(parseInt(e.target.value));
    setPage(0);
  };

  const goToTrades = (userId: string | number | bigint) => {
    navigate(`/management/trades?userId=${userId}`);
  };

  const goToUsersByHandle = (username: string) => {
    if (!username) return;
    navigate(`/management/users?searchByName=${encodeURIComponent(username)}`);
  };

  return (
    <Card>
      <Box sx={{ p: 2 }} >
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4}   alignItems="center">
          <TextField
            label="REFERRER USER ID"
            value={idInput}
            onChange={(e) => setIdInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') searchById(); }}
            size="small"
            sx={{ width: 200 }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton aria-label="search by id" onClick={searchById}>
                    <SearchTwoTone />
                  </IconButton>
                </InputAdornment>
              )
            }}
          />
          <TextField
            label="User name"
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') searchByUsername(); }}
            size="small"
            sx={{ width: 200 }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton aria-label="search by username" onClick={searchByUsername}>
                    <SearchTwoTone />
                  </IconButton>
                </InputAdornment>
              )
            }}
          />
          <TextField
            label="Full name"
            value={fullNameInput}
            onChange={(e) => setFullNameInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') searchByFullName(); }}
            size="small"
            sx={{ width: 200 }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton aria-label="search by full name" onClick={searchByFullName}>
                    <SearchTwoTone />
                  </IconButton>
                </InputAdornment>
              )
            }}
          />

          <Button variant="outlined" onClick={clearFilters}>Refresh</Button>
        </Stack>
      </Box>

      <TableContainer>
        <LoadingOverlay
          active={loading}
          spinner
          styles={{ wrapper: (base) => ({ ...base, width: '100%' }) }}
        >
          <Table sx={{ overflowX: 'auto', width: '100%' }}>
            <TableHead style={{ height: '80px' }}>
              <TableRow>
                <TableCell align="center">No</TableCell>
                <TableCell align="center">REFERRER USER ID</TableCell>
                <TableCell align="center">USER NAME</TableCell>
                <TableCell align="center">FULL NAME</TableCell>
                <TableCell align="center">HANDLE</TableCell>
                <TableCell align="center">TRADE COUNT (7D)</TableCell>

                <TableCell align="center" onClick={() => onSortBy('count')}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <Typography>COUNT</Typography>
                    {orderBy !== 'count' ? (
                      <Remove sx={{ ml: 1 }} />
                    ) : orderDir === 'asc' ? (
                      <ExpandMore sx={{ ml: 1 }} />
                    ) : (
                      <ExpandLess sx={{ ml: 1 }} />
                    )}
                  </Box>
                </TableCell>

                <TableCell align="center" onClick={() => onSortBy('7_days_volume')}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <Typography>7 DAYS VOLUME</Typography>
                    {orderBy !== '7_days_volume' ? (
                      <Remove sx={{ ml: 1 }} />
                    ) : orderDir === 'asc' ? (
                      <ExpandMore sx={{ ml: 1 }} />
                    ) : (
                      <ExpandLess sx={{ ml: 1 }} />
                    )}
                  </Box>
                </TableCell>

                <TableCell align="center" onClick={() => onSortBy('total_volume')}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <Typography>TOTAL VOLUME</Typography>
                    {orderBy !== 'total_volume' ? (
                      <Remove sx={{ ml: 1 }} />
                    ) : orderDir === 'asc' ? (
                      <ExpandMore sx={{ ml: 1 }} />
                    ) : (
                      <ExpandLess sx={{ ml: 1 }} />
                    )}
                  </Box>
                </TableCell>

                <TableCell align="center">REFERRAL PERCENTAGE</TableCell>
                <TableCell align="center">TOTAL EARNING</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {userReferrals.map((item: any, index) => (
                <TableRow key={`table-row-${item.referred_by}`}>
                  <TableCell align="center">{index + 1 + page * limit}</TableCell>
                  <TableCell align="center">{item.referred_by}</TableCell>
                  <TableCell align="center">{item.referrer_user_name}</TableCell>
                  <TableCell align="center">{item.referrer_user_full_name}</TableCell>
                  <TableCell align="center">
                    <Button variant="text" onClick={() => goToUsersByHandle(item.referrer_user_name)}>
                      {item.handle}
                    </Button>
                  </TableCell>
                  <TableCell align="center">
                    <Link
                      component={RouterLink}
                      to={`/management/trades?userId=${item.referred_by}`}
                      underline="hover"
                    >
                      {item.weekly_trade_count == null ? 0 : item.weekly_trade_count}
                    </Link>
                  </TableCell>
                  <TableCell align="center">{item.referral_count || 0}</TableCell>
                  <TableCell align="center">
                    {item.weekly_volume === '' || item.weekly_volume == null
                      ? 0
                      : (+item.weekly_volume).toFixed(2)}
                  </TableCell>
                  <TableCell align="center">
                    {item.total_volume == null ? '0' : (+item.total_volume).toFixed(2)}
                  </TableCell>
                  <TableCell align="center">
                    {item.rev_share_percent_user_invite}
                  </TableCell>
                  <TableCell align="center">
                    {item.total_earning == null ? 0 : (+item.total_earning).toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </LoadingOverlay>
      </TableContainer>

      <Box p={2} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
        <TablePagination
          component="div"
          count={totalCount}
          onPageChange={handlePageChange}
          page={page}
          rowsPerPage={limit}
          onRowsPerPageChange={handleLimitChange}
          rowsPerPageOptions={[5, 10, 20, 50]}
        />

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <TextField value={gotoPage} onChange={(e) => setGotoPage(e.target.value)} />
          <Button
            sx={{ marginLeft: 1 }}
            disabled={
              !gotoPage ||
              +gotoPage === 0 ||
              +gotoPage > Math.ceil(totalCount / limit) ||
              +gotoPage === page + 1
            }
            onClick={() => setPage(+gotoPage - 1)}
          >
            <Typography>Go to page</Typography>
          </Button>
        </Box>
      </Box>
    </Card>
  );
};

export default ReferrersTable;
