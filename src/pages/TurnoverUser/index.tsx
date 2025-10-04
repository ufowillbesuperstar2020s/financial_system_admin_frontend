import { Box, Button, Container, FormControl, Grid, InputLabel, MenuItem, Select, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, TextField, Typography } from "@mui/material"
import { Helmet } from "react-helmet-async"
import { ChangeEvent, useEffect, useState } from "react"
import LoadingOverlay from 'react-loading-overlay-ts';

import useUserRequests from "src/api/userRequests"
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ExpandLess, ExpandMore, Remove } from "@mui/icons-material";
import { toast } from 'react-toastify';
import { ChainIds, getChainConfig } from "src/config";
const durationOptions = [
    {
        label: "1 day",
        value: 1
    },
    {
        label: "2 day",
        value: 2
    },
    {
        label: "7 day",
        value: 7
    },
    {
        label: "1 month",
        value: 30
    }
];

const TurnoverUser = () => {
    const { getTurnoverUser } = useUserRequests();
    const [searchParams, setSearchParams] = useSearchParams();
    const initialPage = parseInt(searchParams.get('page') || '0');
    const initialLimit = parseInt(searchParams.get('limit') || '10');
    const initialDuration = searchParams.get('duration') || '1';
    const initialOrderBy = searchParams.get('orderBy') as typeof orderBy | undefined;
    const initialChain = searchParams.get('chainId') as string | undefined;
    const initialOrderDir = (searchParams.get('orderDir') as 'asc' | 'desc') || 'desc';

    const [orderBy, setOrderBy] = useState<
        'volume' | 'count' | 'created_at' | undefined
    >(initialOrderBy);
    const [chainId, setChainId] = useState(initialChain);
    const [duration, setDuration] = useState(Number(initialDuration));
    const [users, setUsers] = useState([])
    const [orderDir, setOrderDir] = useState<'asc' | 'desc'>(initialOrderDir);
    const [page, setPage] = useState<number>(initialPage);
    const [gotoPage, setGotoPage] = useState((initialPage + 1).toString());
    const [limit, setLimit] = useState<number>(initialLimit);
    const [loading, setLoading] = useState(true);
    const [totalCounts, setTotalCounts] = useState(0);
    const syncURL = () => {
        const params = new URLSearchParams({
            page: page.toString(),
            limit: limit.toString(),
            duration: duration.toString(),
            ...(orderBy && { orderBy }),
            ...(chainId && { chainId: chainId }), // Only include chainId if it's not undefined
            orderDir,
        });
        setSearchParams(params);
    };
    const onSortBy = (newOrderBy: typeof orderBy) => {
        if (orderBy === newOrderBy) {
            setOrderDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
        } else {
            setOrderBy(newOrderBy);
            setOrderDir('desc');
        }
    };
    const handlePageChange = (_event: any, newPage: number): void => {
        setPage(newPage);
    };

    const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
        setPage(0);
        setLimit(parseInt(event.target.value));
    };
    const refreshTable = async () => {
        setLoading(true);
        try {
            let turnovers = await getTurnoverUser(
                duration,
                limit,
                page,
                orderBy,
                orderDir,
                chainId
            );
            setUsers(turnovers.data);
            setTotalCounts(turnovers.totalCount);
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
        refreshTable();
    }, [page, limit, orderBy, orderDir, duration, chainId]);

    return (
        <>
            <Helmet>
                <title>Users</title>
            </Helmet>
            <Container>
                <Grid container gap={2}>
                    <Grid item xs={4}>
                        <FormControl style={{ width: '200px' }}>
                            <InputLabel>Duration</InputLabel>
                            <Select
                                value={duration}
                                label="duration"
                                onChange={(e) => setDuration(e.target.value as number)}
                            >
                                {durationOptions.map((option) => (
                                    <MenuItem key={option.value} value={option.value}>
                                        {option.label}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={4}>
                        <FormControl style={{ width: '200px' }}>
                            <InputLabel>Chain</InputLabel>
                            <Select
                                value={chainId ?? 'all'} // Default to undefined if no chain is selected
                                label="Chain"
                                onChange={(e) => {
                                    const selectedChainId = e.target.value === 'all' ? undefined : e.target.value; // Handle "All" selection
                                    setChainId(selectedChainId);
                                }}
                            >
                                <MenuItem value={'all'}>All</MenuItem> {/* Default option for "All" */}
                                {ChainIds.map((chainId) => (
                                    <MenuItem key={chainId} value={chainId}>
                                        {getChainConfig(chainId).name} {/* Use chain name as label */}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                        <TableContainer>
                            <LoadingOverlay
                                active={loading}
                                spinner
                                styles={{
                                    wrapper: (base) => ({ ...base, width: '100%' })
                                }}
                            >
                                <Table>
                                    <TableHead>
                                        <TableRow>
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
                                            <TableCell align="center" onClick={() => onSortBy('volume')}>
                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    <Typography>{2 * Number(duration)} days Trade volume</Typography>
                                                    {orderBy !== 'volume' ? (
                                                        <Remove sx={{ ml: 1 }} />
                                                    ) : orderDir === 'asc' ? (
                                                        <ExpandMore sx={{ ml: 1 }} />
                                                    ) : (
                                                        <ExpandLess sx={{ ml: 1 }} />
                                                    )}
                                                </Box>
                                            </TableCell>
                                            <TableCell align="center" onClick={() => onSortBy('volume')}>
                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    <Typography>Trade volume</Typography>
                                                    {orderBy !== 'volume' ? (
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
                                                    <Typography>Trade Count</Typography>
                                                    {orderBy !== 'count' ? (
                                                        <Remove sx={{ ml: 1 }} />
                                                    ) : orderDir === 'asc' ? (
                                                        <ExpandMore sx={{ ml: 1 }} />
                                                    ) : (
                                                        <ExpandLess sx={{ ml: 1 }} />
                                                    )}
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {
                                            users.map((item, i) => (
                                                <TableRow key={`table-row-${item.id}`}>
                                                    <TableCell align="center"><a href={`/management/trades?userId=${item.id}`}>{item.id}</a></TableCell>
                                                    <TableCell align="center">{item.username || item.full_name}</TableCell>
                                                    <TableCell align="center">{item.created_at}</TableCell>
                                                    <TableCell align="center">${item.trade_volume_duration2x}</TableCell>
                                                    <TableCell align="center">${item.total_trade_volume}</TableCell>
                                                    <TableCell align="center">{item.total_tx_count}</TableCell>
                                                </TableRow>
                                            ))
                                        }
                                    </TableBody>
                                </Table>
                            </LoadingOverlay>
                        </TableContainer>
                    </Grid>
                </Grid>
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
            </Container >
        </>
    )
}

export default TurnoverUser