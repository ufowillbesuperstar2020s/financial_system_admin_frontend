import { Box, Button, Container, FormControl, Grid, InputLabel, MenuItem, Select, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, TextField, Typography } from "@mui/material"
import { Helmet } from "react-helmet-async"
import { ChangeEvent, useEffect, useState } from "react"
import LoadingOverlay from 'react-loading-overlay-ts';
import useOnChainSwap from "src/api/onchainSwap";
import { toast } from 'react-toastify';
import { useNavigate, useSearchParams } from 'react-router-dom';

const OnChainSwap = () => {
  const { getAddressInfo, updateContractName } = useOnChainSwap();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialPage = parseInt(searchParams.get('page') || '0');
  const initialLimit = parseInt(searchParams.get('limit') || '10');
  
  const [addresses, setAddresses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editableNames, setEditableNames] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<Record<string, boolean>>({});
  const [page, setPage] = useState<number>(initialPage);
  const [gotoPage, setGotoPage] = useState((initialPage + 1).toString());
  const [limit, setLimit] = useState<number>(initialLimit);
  const [totalCounts, setTotalCounts] = useState(0);

  const syncURL = () => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    setSearchParams(params);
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
      const data = await getAddressInfo();
      setAddresses(data);
      setTotalCounts(data.length);
      
      
      const names: Record<string, string> = {};
      data.forEach((item: any) => {
        names[item.to_address] = item.name || '';
      });
      setEditableNames(names);
    } catch (error) {
      console.error(error);
      toast.error('Failed to get address info', {
        position: 'top-right',
        autoClose: 1500
      });
    } finally {
      setLoading(false);
    }
    setGotoPage((page + 1).toString());
  };

  const handleNameChange = (address: string, value: string) => {
    setEditableNames(prev => ({
      ...prev,
      [address]: value
    }));
  };

  const handleSaveName = async (address: string) => {
    setSaving(prev => ({ ...prev, [address]: true }));
    try {
      await updateContractName(address, editableNames[address]);
      toast.success('Name updated successfully!', {
        position: 'top-right',
        autoClose: 1500
      });
      
      
      setAddresses(prev => prev.map(item => 
        item.to_address === address 
          ? { ...item, name: editableNames[address] } 
          : item
      ));
    } catch (error) {
      console.error(error);
      toast.error('Failed to update name', {
        position: 'top-right',
        autoClose: 1500
      });
    } finally {
      setSaving(prev => ({ ...prev, [address]: false }));
    }
  };

  useEffect(() => {
    syncURL();
    refreshTable();
  }, [page, limit]);

  
  const startIndex = page * limit;
  const endIndex = startIndex + limit;
  const paginatedAddresses = addresses.slice(startIndex, endIndex);

  return (
    <>
      <Helmet>
        <title>OnchainSwap</title>
      </Helmet>
      <Container>
        {/* <Box mb={1}>
          <Typography variant="h4">Contract Addresses</Typography>
          <Typography variant="subtitle1">
            Show contract address from last 24H
          </Typography>
        </Box> */}

        <Grid container gap={1}>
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
                    <TableCell align="center">No</TableCell>
                      <TableCell align="center">Contract Address</TableCell>
                      <TableCell align="center">Swap Count</TableCell>
                      <TableCell align="center">Contract Name</TableCell>
                      <TableCell align="center">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {paginatedAddresses.map((item, index) => (
                      <TableRow key={item.to_address}>
                        <TableCell align="center">
                          <Typography fontFamily="monospace">
                          {startIndex + index + 1}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                           <Typography
                            fontFamily="monospace"
                              sx={{
                                color: item.to_address === '0x1c4Ae91dfa56e49fcA849edE553759E1f5f04D9F' ? 'red' : 'inherit'
                              }}
                            >
                              {item.to_address}
                            </Typography>
                          </TableCell>
                        <TableCell align="center">{item.count}</TableCell>
                        <TableCell align="center">
                          <TextField
                            value={editableNames[item.to_address] || ''}
                            onChange={(e) => handleNameChange(item.to_address, e.target.value)}
                            size="small"
                            fullWidth
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Button 
                            variant="contained" 
                            color="primary"
                            onClick={() => handleSaveName(item.to_address)}
                            disabled={saving[item.to_address]}
                          >
                            {saving[item.to_address] ? 'Saving...' : 'Save'}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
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
              size="small"
              type="number"
            />
            <Button
              sx={{ marginLeft: 1 }}
              disabled={
                !gotoPage ||
                +gotoPage === 0 ||
                +gotoPage > Math.ceil(totalCounts / limit) ||
                +gotoPage === page + 1
              }
              onClick={() => setPage(Math.min(Math.max(1, +gotoPage), Math.ceil(totalCounts / limit)) - 1)}
              variant="contained"
            >
              <Typography>Go to page</Typography>
            </Button>
          </Box>
        </Box>
      </Container>
    </>
  )
}

export default OnChainSwap;