import { Avatar, Box, Typography } from '@mui/material';

const getInitials = (name) => {
  if (!name) return '?';
  const parts = name.split(' ');
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name[0].toUpperCase();
};

const UserAvatar = ({ user, showName = true, size = 'small' }) => {
  const avatarSize = size === 'small' ? 32 : size === 'medium' ? 40 : 48;
  
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Avatar
        sx={{ width: avatarSize, height: avatarSize, bgcolor: 'primary.main' }}
        src={user?.avatar}
      >
        {getInitials(user?.name)}
      </Avatar>
      {showName && (
        <Typography variant="body2">
          {user?.name}
        </Typography>
      )}
    </Box>
  );
};

export default UserAvatar;

