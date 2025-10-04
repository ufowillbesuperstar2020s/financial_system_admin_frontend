import { ChangeEvent, useEffect, useState } from 'react';
import LoadingOverlay from 'react-loading-overlay-ts';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';

import {
  EditTwoTone,
  ExpandMore,
  ExpandLess,
  Remove,
  SearchTwoTone
} from '@mui/icons-material';
import {
  Box,
  Button,
  Card,
  CardHeader,
  Divider,
  IconButton,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography,
  useTheme,
  FormControlLabel,
  Checkbox
} from '@mui/material';

import useUserRequests from 'src/api/userRequests';
import { User } from 'src/models/user';

const UsersManagementTable = () => {
  const navigate = useNavigate();
  const { getUsersRequest } = useUserRequests();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialPage = parseInt(searchParams.get('page') || '0');
  const initialLimit = parseInt(searchParams.get('limit') || '10');
  const initialSearchByName = searchParams.get('searchByName') || '';
  const initialSearchByReferral = searchParams.get('searchByReferral') || '';
  const initialGroupName = searchParams.get('groupName') || '';
  const initialOrderBy = searchParams.get('orderBy') as
    | typeof orderBy
    | undefined;
  const initialOrderDir =
    (searchParams.get('orderDir') as 'asc' | 'desc') || 'desc';

  const [page, setPage] = useState<number>(initialPage);
  const [gotoPage, setGotoPage] = useState((initialPage + 1).toString());
  const [limit, setLimit] = useState<number>(initialLimit);
  const [searchByName, setSearchByName] = useState(initialSearchByName);
  const [searchByReferral, setSearchByReferral] = useState(
    initialSearchByReferral
  );
  const [groupName, setGroupName] = useState(initialGroupName);
  const [loading, setLoading] = useState(true);
  const [usersData, setUsersData] = useState<User[]>([]);
  const [totalCounts, setTotalCounts] = useState(0);
  const [orderBy, setOrderBy] = useState<
    | 'volume'
    | 'count'
    | 'ref_vol'
    | 'ref_weekly_vol'
    | 'ref_weekly_share'
    | undefined
  >(initialOrderBy);
  const [orderDir, setOrderDir] = useState<'asc' | 'desc'>(initialOrderDir);
  const initialAlphaUser =
    (searchParams.get('alpha_user') || '').toLowerCase() === 'true' ||
    (searchParams.get('alpha_user') || '') === '1';

  const [alphaOnly, setAlphaOnly] = useState<boolean>(initialAlphaUser);
  const syncURL = () => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      searchByName,
      searchByReferral,
      groupName,
      ...(orderBy && { orderBy }),
      orderDir,
      ...(alphaOnly ? { alpha_user: 'true' } : {})
    });
    setSearchParams(params);
  };

  const getUsers = async () => {
    setLoading(true);
    try {
      const usersList = await getUsersRequest(
        page,
        limit,
        searchByName,
        searchByReferral,
        orderBy,
        orderDir,
        groupName,
        alphaOnly
      );
      setUsersData(usersList.data);
      setTotalCounts(usersList.totalCount);
    } catch (error) {
      console.error(error);
      toast.error('Failed to get users data.', {
        position: 'top-right',
        autoClose: 1500
      });
    } finally {
      setLoading(false);
    }
    setGotoPage((page + 1).toString());
  };

  useEffect(() => {
    syncURL();
    getUsers();
  }, [
    page,
    limit,
    searchByName,
    searchByReferral,
    orderBy,
    orderDir,
    groupName,
    alphaOnly
  ]);

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setPage(0);
    setLimit(parseInt(event.target.value));
  };

  const onSortBy = (newOrderBy: typeof orderBy) => {
    if (orderBy === newOrderBy) {
      setOrderDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setOrderBy(newOrderBy);
      setOrderDir('desc');
    }
  };

  const onSearch = () => {
    setPage(0);
    getUsers();
  };

  const theme = useTheme();

  return (
    <Card>
      <CardHeader
        action={
          <div style={{ display: 'flex' }}>
            <FormControlLabel
              sx={{ mr: 2 }}
              control={
                <Checkbox
                  checked={alphaOnly}
                  onChange={(e) => setAlphaOnly(e.target.checked)}
                />
              }
              label="Alpha"
            />
            <TextField
              sx={{ mr: 2 }}
              size="small"
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchTwoTone />
                  </InputAdornment>
                )
              }}
              value={searchByName}
              placeholder="Search by name..."
              onChange={(e) => setSearchByName(e.target.value)}
            />
            <TextField
              sx={{ mr: 2 }}
              size="small"
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchTwoTone />
                  </InputAdornment>
                )
              }}
              value={groupName}
              placeholder="Search by Group Name..."
              onChange={(e) => setGroupName(e.target.value)}
            />
            <TextField
              size="small"
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchTwoTone />
                  </InputAdornment>
                )
              }}
              value={searchByReferral}
              placeholder="Search by referral (userID)..."
              onChange={(e) => setSearchByReferral(e.target.value)}
            />
            <Button onClick={onSearch}>Search</Button>
          </div>
        }
      />

      <Divider />
      <TableContainer>
        <LoadingOverlay
          active={loading}
          spinner
          styles={{
            wrapper: (base) => ({ ...base, width: '100%' })
          }}
        >
          <Table sx={{ overflowX: 'auto', width: '100%' }}>
            {usersData.length > 0 && (
              <>
                <TableHead style={{ height: '80px' }}>
                  <TableRow>
                    <TableCell align="center">No</TableCell>
                    <TableCell align="center">Id</TableCell>
                    <TableCell align="center">Name</TableCell>
                    <TableCell
                      align="center"
                      onClick={() => onSortBy(undefined)}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        <Typography>Created At</Typography>
                        {orderBy !== undefined ? (
                          <Remove sx={{ ml: 1 }} />
                        ) : orderDir === 'asc' ? (
                          <ExpandMore sx={{ ml: 1 }} />
                        ) : (
                          <ExpandLess sx={{ ml: 1 }} />
                        )}
                      </Box>
                    </TableCell>
                    <TableCell align="center" onClick={() => onSortBy('count')}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        <Typography>7D Trade Count</Typography>
                        {orderBy !== 'count' ? (
                          <Remove sx={{ ml: 1 }} />
                        ) : orderDir === 'asc' ? (
                          <ExpandMore sx={{ ml: 1 }} />
                        ) : (
                          <ExpandLess sx={{ ml: 1 }} />
                        )}
                      </Box>
                    </TableCell>
                    <TableCell
                      align="center"
                      onClick={() => onSortBy('volume')}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        <Typography>7D Trade Volume (USD)</Typography>
                        {orderBy !== 'volume' ? (
                          <Remove sx={{ ml: 1 }} />
                        ) : orderDir === 'asc' ? (
                          <ExpandMore sx={{ ml: 1 }} />
                        ) : (
                          <ExpandLess sx={{ ml: 1 }} />
                        )}
                      </Box>
                    </TableCell>
                    <TableCell align="center">Referred By</TableCell>
                    <TableCell
                      align="center"
                      onClick={() => onSortBy('ref_vol')}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        <Typography>Referral Vol</Typography>
                        {orderBy !== 'ref_vol' ? (
                          <Remove sx={{ ml: 1 }} />
                        ) : orderDir === 'asc' ? (
                          <ExpandMore sx={{ ml: 1 }} />
                        ) : (
                          <ExpandLess sx={{ ml: 1 }} />
                        )}
                      </Box>
                    </TableCell>
                    <TableCell align="center">2nd Referral Vol</TableCell>
                    <TableCell
                      align="center"
                      onClick={() => onSortBy('ref_weekly_vol')}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        <Typography>Referral Weekly Vol</Typography>
                        {orderBy !== 'ref_weekly_vol' ? (
                          <Remove sx={{ ml: 1 }} />
                        ) : orderDir === 'asc' ? (
                          <ExpandMore sx={{ ml: 1 }} />
                        ) : (
                          <ExpandLess sx={{ ml: 1 }} />
                        )}
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      2nd Referral Weekly Vol
                    </TableCell>
                    <TableCell
                      align="center"
                      onClick={() => onSortBy('ref_weekly_share')}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        <Typography>Referral Weekly Share</Typography>
                        {orderBy !== 'ref_weekly_share' ? (
                          <Remove sx={{ ml: 1 }} />
                        ) : orderDir === 'asc' ? (
                          <ExpandMore sx={{ ml: 1 }} />
                        ) : (
                          <ExpandLess sx={{ ml: 1 }} />
                        )}
                      </Box>
                    </TableCell>
                    <TableCell align="center">Group Name</TableCell>
                    <TableCell align="center">Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {usersData.map((user, index) => {
                    return (
                      <TableRow hover key={user.id}>
                        <TableCell align="center">
                          <Typography
                            variant="body1"
                            fontWeight="bold"
                            color="text.primary"
                            gutterBottom
                            noWrap
                            component="p"
                          >
                            {index + 1}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Typography
                            variant="body1"
                            fontWeight="bold"
                            color="text.primary"
                            gutterBottom
                            noWrap
                          >
                            {user.id}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Typography
                            variant="body1"
                            fontWeight="bold"
                            color="text.primary"
                            gutterBottom
                            noWrap
                          >
                            {user.username || user.full_name}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Typography
                            variant="body1"
                            fontWeight="bold"
                            color="text.primary"
                            gutterBottom
                            noWrap
                          >
                            {new Date(user.created_at).toLocaleString('en-US', {
                              year: 'numeric',
                              month: 'numeric',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: 'numeric'
                            })}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Typography
                            variant="body1"
                            fontWeight="bold"
                            color="text.primary"
                            gutterBottom
                            noWrap
                          >
                            {user.weekly_trade_count || 0}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Typography
                            variant="body1"
                            fontWeight="bold"
                            color="text.primary"
                            gutterBottom
                            noWrap
                          >
                            {user.weekly_trade_volume
                              ? (+user.weekly_trade_volume).toFixed(6)
                              : 0}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Typography
                            variant="body1"
                            fontWeight="bold"
                            color="text.primary"
                            gutterBottom
                            noWrap
                          >
                            {user.referred_by}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          {(+user.rev_total_amount).toFixed(2) || '0'}
                        </TableCell>
                        <TableCell align="center">
                          {(+user.rev_second_total_amount).toFixed(2) || '0'}
                        </TableCell>
                        <TableCell align="center">
                          {(+user.rev_weekly_amount).toFixed(2) || '0'}
                        </TableCell>
                        <TableCell align="center">
                          {(+user.rev_second_weekly_amount).toFixed(2) || '0'}
                        </TableCell>
                        <TableCell align="center">
                          {(+user.rev_weekly_share_amount).toFixed(2) || '0'}
                        </TableCell>
                        <TableCell align="center">
                          <Typography
                            variant="body1"
                            fontWeight="bold"
                            color="text.primary"
                            gutterBottom
                            noWrap
                          >
                            {user.group_name || '-'}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Tooltip title="Edit User" arrow>
                            <IconButton
                              sx={{
                                '&:hover': {
                                  background: theme.colors.primary.lighter
                                },
                                color: theme.palette.primary.main
                              }}
                              color="inherit"
                              size="small"
                              onClick={() =>
                                navigate(`/management/users/${user.id}`)
                              }
                            >
                              <EditTwoTone fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </>
            )}
          </Table>
        </LoadingOverlay>
      </TableContainer>

      <Box
        p={2}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end'
        }}
      >
        <TablePagination
          component="div"
          count={totalCounts}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleLimitChange}
          page={page}
          rowsPerPage={limit}
          rowsPerPageOptions={[5, 10, 25, 30]}
        />
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <TextField
            value={gotoPage}
            onChange={(e) => setGotoPage(e.target.value)}
          />
          <Button
            sx={{ marginLeft: 1 }}
            disabled={
              !gotoPage ||
              +gotoPage === 0 ||
              +gotoPage > Math.ceil(totalCounts / limit) ||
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

export default UsersManagementTable;
