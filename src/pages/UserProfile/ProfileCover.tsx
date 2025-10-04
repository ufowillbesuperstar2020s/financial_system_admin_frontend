import { useNavigate } from 'react-router-dom';
import { Box, Typography, Tooltip, IconButton } from '@mui/material';

import ArrowBackTwoToneIcon from '@mui/icons-material/ArrowBackTwoTone';

const ProfileCover = ({ user }) => {
  const navigate = useNavigate();
  return (
    <>
      <Box display="flex" mb={3}>
        <Tooltip arrow placement="top" title="Go back">
          <IconButton
            onClick={() => {
              navigate(`/management/users`);
            }}
            color="primary"
            sx={{ p: 2, mr: 2 }}
          >
            <ArrowBackTwoToneIcon />
          </IconButton>
        </Tooltip>
        <Box style={{ marginTop: 10 }}>
          <Typography variant="h3" component="h3" gutterBottom>
            Profile for {user.username}
          </Typography>
        </Box>
      </Box>
    </>
  );
};

export default ProfileCover;
