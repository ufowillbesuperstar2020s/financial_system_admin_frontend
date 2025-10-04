import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import {
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  CircularProgress,
  MenuItem,
  TextField
} from '@mui/material';
import useUserRequests from 'src/api/userRequests';
import useAuthRequests from 'src/api/authRequests'; 
import SuspenseLoader from 'src/components/SuspenseLoader';
import { User } from 'src/models/user';
import ProfileCover from './ProfileCover';



function UserProfile() {
  const navigate = useNavigate();
  const { getUserByIdRequest, updateUserByIdRequest, deleteUsersRequest } = useUserRequests();
  const { getMe } = useAuthRequests(); 
  const { userID } = useParams();
  const [userData, setUserData] = useState<User>(null);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [canDelete, setCanDelete] = useState(false); 
  const token = useSelector((state: any) => state.auth.token);

  

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        const userDetail = await getUserByIdRequest(userID);
        setUserData(userDetail);

        
        if (token?.id_token) {
          const me = await getMe(token.id_token);
          setCanDelete(!!me.canDelete);
        } else {
          setCanDelete(false);
        }
      } catch {
        toast.error('Failed to get user profile.', {
          position: 'top-right',
          autoClose: 1500
        });
        navigate(-1);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    if (name === 'beta_tester' || name === 'alpha_user') {
      setUserData({ ...userData, [name]: value === 'true' });
    } else {
      setUserData({ ...userData, [name]: value });
    }
  };

  const updateUser = async () => {
    if (updateLoading) return;
    setUpdateLoading(true);
    const userDetail = await updateUserByIdRequest(userID, userData);
    if (userDetail) {
      toast.success('User profile updated successfully.', {
        position: 'bottom-right',
        autoClose: 2000
      });
    } else {
      toast.error('User profile update failed.', {
        position: 'bottom-right',
        autoClose: 2000
      });
    }
    setUpdateLoading(false);
  };

  const deleteUser = async () => {
    if (!canDelete) {
      toast.error('You do not have permission to delete.', {
        position: 'bottom-right',
        autoClose: 2000
      });
      return;
    }
    if (deleteLoading) return;
    setDeleteLoading(true);
    const response = await deleteUsersRequest(userID.toString());
    if (response) {
      toast.success(`User ${userID} deleted successfully.`, {
        position: 'bottom-right',
        autoClose: 2000
      });
      navigate(-1);
    } else {
      toast.error(`User ${userID} delete failed.`, {
        position: 'bottom-right',
        autoClose: 2000
      });
    }
    setDeleteLoading(false);
  };
  const testerOption = [
    {
      value: 'true',
      label: 'True'
    },
    {
      value: 'false',
      label: 'False'
    }
  ];

  return (
    <>
      <Helmet>
        <title>User Details - Management</title>
      </Helmet>
      <Container sx={{ mt: 3 }} maxWidth="lg">
        {loading ? (
          <SuspenseLoader />
        ) : (
          <>
            <Grid
              container
              direction="row"
              justifyContent="center"
              alignItems="stretch"
              spacing={3}
            >
              <Grid item xs={12} md={12}>
                {userData && <ProfileCover user={userData} />}
              </Grid>
            </Grid>

            <Card>
              <CardContent>
                <Grid container spacing={3} mt={0}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      disabled
                      id="outlined-disabled"
                      label="UserId"
                      fullWidth
                      value={userData.id}
                      margin="normal"

                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      disabled
                      id="outlined-required"
                      label="User Name"
                      value={userData.username || userData.full_name}
                      fullWidth
                      margin="normal"
                    />
                  </Grid>
                </Grid>
                <Grid container spacing={3} mt={0}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="outlined-required"
                      label="Referred By"
                      name="referred_by"
                      value={userData.referred_by}
                      fullWidth
                      margin="normal"
                      onChange={handleInputChange}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="outlined-required"
                      label="REFERRAL ID"
                      name="referral_id"
                      value={userData.referral_id}
                      fullWidth
                      margin="normal"
                      onChange={handleInputChange}
                    />
                  </Grid>
                </Grid>
                <Grid container spacing={3} mt={0}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="outlined-required"
                      label="Rev Share For Token Call (%)"
                      value={userData.rev_share_percent_token_call}
                      fullWidth
                      margin="normal"
                      name="rev_share_percent_token_call"
                      onChange={handleInputChange}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="outlined-required"
                      label="Rev Share For User Invite (%)"
                      value={userData.rev_share_percent_user_invite}
                      fullWidth
                      margin="normal"
                      name="rev_share_percent_user_invite"
                      onChange={handleInputChange}
                    />
                  </Grid>
                </Grid>
                <Grid container spacing={3} mt={0}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="outlined-select-currency"
                      select
                      label="Beta Tester"
                      name="beta_tester"
                      value={userData.beta_tester}
                      fullWidth
                      margin="normal"
                      onChange={handleInputChange}
                    >
                      {testerOption.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="outlined-select-currency"
                      select
                      label="Alpha User"
                      name="alpha_user"
                      value={userData.alpha_user}
                      fullWidth
                      margin="normal"
                      onChange={handleInputChange}
                    >
                      {testerOption.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                </Grid>
              </CardContent>
              <Grid
                container
                direction="row"
                justifyContent="center"
                alignItems="stretch"
                spacing={3}
              >
                <Button
                  sx={{ mt: { xs: 2, md: 4 }, mb: { xs: 2, md: 3 } }}
                  variant="contained"
                  style={{
                    width: '250px',
                    height: '50px',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                  }}
                  onClick={updateUser}
                >
                  Update
                  {updateLoading && (
                    <CircularProgress
                      color="inherit"
                      size={20}
                      thickness={5}
                      style={{ marginLeft: 10 }}
                    />
                  )}
                </Button>
                <Button
                  sx={{ mt: { xs: 2, md: 4 }, mb: { xs: 2, md: 3 } }}
                  variant="contained"
                  disabled={!canDelete || deleteLoading} 
                  style={{
                    width: '250px',
                    height: '50px',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    opacity: canDelete ? 1 : 0.5, 
                    cursor: canDelete ? 'pointer' : 'not-allowed' 
                  }}
                  onClick={deleteUser}
                  title={!canDelete ? 'You do not have permission to delete' : ''}
                >
                  Delete
                  {deleteLoading && (
                    <CircularProgress
                   color="inherit"
                   size={20}
                  thickness={5}
                   style={{ marginLeft: 10 }}
                  />
                  )}
                </Button>
              </Grid>
            </Card>
          </>
        )}
      </Container>
    </>
  );
}

export default UserProfile;
