import { useState, useEffect, ChangeEvent } from 'react';
import {
  Box,
  Card,
  CardHeader,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  Button,
  Typography
} from '@mui/material';
import LoadingOverlay from 'react-loading-overlay-ts';
import { toast } from 'react-toastify';
import { makeStyles } from '@mui/styles';

interface HolderClaimData {
  address: string;
  totalReward: string;
  totalClaimed: string;
  pendingClaim: string;
}
import { useClaimDataApi } from 'src/api/claimData';

const useStyles = makeStyles(() => ({
  root: {
    width: '100%',
    overflow: 'hidden'
  },
  card: {
    width: '100%'
  },
  tableContainer: {
    width: '100%',
    overflowX: 'auto'
  },
  fullWidthTable: {
    width: '100%',
    minWidth: '100%'
  },
  hoverStyle: {
    cursor: 'pointer'
  },
  filterInput: {
    width: '220px',
    '& input': {
      fontSize: '14px',
      padding: '6px 8px'
    }
  },
  tableHeadCell: {
    textAlign: 'center',
    verticalAlign: 'middle',
    padding: '6px 8px',
    whiteSpace: 'nowrap'
  },
  tableBodyCell: {
    textAlign: 'center',
    verticalAlign: 'middle',
    padding: '6px 8px',
    whiteSpace: 'nowrap'
  },
  paginationContainer: {
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-end'
  }
}));
const ClaimBoard = () => {
  const { data, loading, error, totalCount, refetch } = useClaimDataApi();
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const classes = useStyles();

  useEffect(() => {
    refetch(searchTerm, page + 1, limit);
  }, [page, limit, searchTerm]);

  const handlePageChange = (event: unknown, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
    setPage(0);
  };

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(event.target.value);
    setPage(0);
  };

  return (
    <Card className={classes.card}>
      <CardHeader
        title="Claim Data Dashboard"
        action={
          <Box display="flex" alignItems="center" gap={4}>
            <TextField
              className={classes.filterInput}
              placeholder="Search by Claim address"
              value={searchTerm}
              onChange={handleSearchChange}
              size="small"
            />
            <Button 
              variant="contained" 
              onClick={() => refetch(searchTerm, page + 1, limit)}
            >
              Refresh
            </Button>
          </Box>
        }
      />
      <Divider />
      <TableContainer className={classes.tableContainer}>
        <LoadingOverlay
          active={loading}
          spinner
          styles={{
            wrapper: {
              width: '100%'
            }
          }}
        >
          <Table className={classes.fullWidthTable}>
            <TableHead>
              <TableRow>
                <TableCell className={classes.tableHeadCell}>No</TableCell>
                <TableCell className={classes.tableHeadCell}>Address</TableCell>
                <TableCell className={classes.tableHeadCell}>Total Reward</TableCell>
                <TableCell className={classes.tableHeadCell}>Total Claimed</TableCell>
                <TableCell className={classes.tableHeadCell}>Pending Claim</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.length > 0 ? (
                data.map((item, index) => (
                  <TableRow hover key={`${item.address}-${index}`}>
                    <TableCell className={classes.tableBodyCell}>{page * limit + index + 1}</TableCell>
                    <TableCell className={classes.tableBodyCell}>{item.address}</TableCell>
                    <TableCell className={classes.tableBodyCell}>{item.totalReward}</TableCell>
                    <TableCell className={classes.tableBodyCell}>{item.totalClaimed}</TableCell>
                    <TableCell className={classes.tableBodyCell}>{item.pendingClaim}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    {loading ? 'Loading...' : (searchTerm ? 'No matching records found' : 'No data available')}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </LoadingOverlay>
      </TableContainer>
      <Box className={classes.paginationContainer} p={2}>
        <TablePagination
          component="div"
          count={totalCount}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleLimitChange}
          page={page}
          rowsPerPage={limit}
          rowsPerPageOptions={[5, 10, 25, 50]}
        />
      </Box>
    </Card>
  );
};
export default ClaimBoard;