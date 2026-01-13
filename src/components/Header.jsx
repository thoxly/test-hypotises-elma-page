import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Avatar,
  Chip,
  Alert
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import CloseIcon from '@mui/icons-material/Close';

const HEADER_HEIGHT = 64;

const Header = () => {
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [profileAnchor, setProfileAnchor] = useState(null);
  const [showBanner, setShowBanner] = useState(false); // Set to true to show system message

  const notifications = [
    { id: 1, text: 'Новый проект создан', time: '5 мин назад' },
    { id: 2, text: 'Задача требует внимания', time: '1 час назад' },
  ];

  const handleNotificationClick = (event) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleNotificationClose = () => {
    setNotificationAnchor(null);
  };

  const handleProfileClick = (event) => {
    setProfileAnchor(event.currentTarget);
  };

  const handleProfileClose = () => {
    setProfileAnchor(null);
  };

  const user = {
    name: 'Иванов Иван Иванович',
    company: 'ООО "ТехноСофт"',
    avatar: null
  };

  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name[0].toUpperCase();
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: 'background.paper',
          color: 'text.primary',
          boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
        }}
      >
        <Toolbar>
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 0, fontWeight: 'bold', mr: 4 }}
          >
            ELMA
          </Typography>

          {showBanner && (
            <Alert
              severity="warning"
              sx={{ flexGrow: 1, mr: 2 }}
              action={
                <IconButton
                  size="small"
                  onClick={() => setShowBanner(false)}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              }
            >
              Сервер недоступен. Переподключение…
            </Alert>
          )}

          <Box sx={{ flexGrow: 1 }} />

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton
              color="inherit"
              onClick={handleNotificationClick}
              sx={{ color: 'text.primary' }}
            >
              <Badge badgeContent={notifications.length} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>

            <Menu
              anchorEl={notificationAnchor}
              open={Boolean(notificationAnchor)}
              onClose={handleNotificationClose}
            >
              {notifications.length > 0 ? (
                notifications.map((notification) => (
                  <MenuItem key={notification.id} onClick={handleNotificationClose}>
                    <Box>
                      <Typography variant="body2">{notification.text}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {notification.time}
                      </Typography>
                    </Box>
                  </MenuItem>
                ))
              ) : (
                <MenuItem onClick={handleNotificationClose}>
                  <Typography variant="body2">Нет уведомлений</Typography>
                </MenuItem>
              )}
            </Menu>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                cursor: 'pointer',
                px: 1,
                py: 0.5,
                borderRadius: 1,
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
              }}
              onClick={handleProfileClick}
            >
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: 'primary.main',
                }}
              >
                {getInitials(user.name)}
              </Avatar>
              <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                <Typography variant="body2" fontWeight="medium">
                  {user.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {user.company}
                </Typography>
              </Box>
            </Box>

            <Menu
              anchorEl={profileAnchor}
              open={Boolean(profileAnchor)}
              onClose={handleProfileClose}
            >
              <MenuItem onClick={handleProfileClose}>
                <AccountCircleIcon sx={{ mr: 1 }} />
                Профиль
              </MenuItem>
              <MenuItem onClick={handleProfileClose}>Настройки</MenuItem>
              <MenuItem onClick={handleProfileClose}>Выход</MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>
    </>
  );
};

export { HEADER_HEIGHT };
export default Header;

