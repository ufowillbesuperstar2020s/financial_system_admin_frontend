import jwtDecode from 'jwt-decode';
import { Helmet } from 'react-helmet-async';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import useAuthRequests from 'src/api/authRequests';
import GLoginButton from 'src/components/GLoginButton';
import Logo from 'src/components/LogoSign';
import { setToken } from 'src/store/authSlice';
import { setLoginStatus } from 'src/store/userSlice';
import { CredentialType } from 'src/store/userSliceTypes';

import { Box, Card, Container, Grid, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useGoogleLogin } from '@react-oauth/google';

const OverviewWrapper = styled(Box)(
  () => `
    overflow: auto;
    flex: 1;
    overflow-x: hidden;
    align-items: center;
`
);

const TypographyH1 = styled(Typography)(
  ({ theme }) => `
    font-size: ${theme.typography.pxToRem(50)};
`
);

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { getToken } = useAuthRequests();

  const googleLogin = useGoogleLogin({
    onSuccess: async ({ code }) => {
      const data = await getToken(code);
      const { email }: CredentialType = jwtDecode(data.token.id_token);

      if (!data.isError && email.indexOf('@looter.ai') > -1) {
        dispatch(setLoginStatus('done'));
        dispatch(setToken(data.token));
        toast.success('Logged in successfully.', {
          position: 'top-right',
          autoClose: 1500
        });
        navigate(`/management/dashboard`);
      } else {
        toast.error('Failed to login.', {
          position: 'top-right',
          autoClose: 1500
        });
      }
    },
    onError: console.error,
    flow: 'auth-code'
  });

  return (
    <OverviewWrapper>
      <Helmet>
        <title>Login</title>
      </Helmet>
      <Container maxWidth="lg">
        <Box display="flex" justifyContent="center" py={5} alignItems="center">
          <Logo />
        </Box>
        <Card sx={{ p: 10, mb: 10, borderRadius: 12 }}>
          <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
            <Grid
              spacing={{ xs: 6, md: 10 }}
              justifyContent="center"
              alignItems="center"
              container
            >
              <Grid item md={10} lg={12} mx="auto">
                <TypographyH1 sx={{ mb: 2 }} variant="h1">
                  Looter AI
                </TypographyH1>
              </Grid>
              <Grid
                item
                lg={12}
                mx="auto"
                flexDirection={'column'}
                alignItems="center"
                display="flex"
              >
                <GLoginButton onClick={googleLogin} />
              </Grid>
            </Grid>
          </Container>
        </Card>
      </Container>
    </OverviewWrapper>
  );
}

export default Login;
