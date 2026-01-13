import { useLocation, useNavigate } from 'react-router-dom';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box
} from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import AssignmentIcon from '@mui/icons-material/Assignment';
import TaskIcon from '@mui/icons-material/Task';
import EventIcon from '@mui/icons-material/Event';
import AssessmentIcon from '@mui/icons-material/Assessment';
import { HEADER_HEIGHT } from './Header';

const SIDEBAR_WIDTH = 240;

const menuItems = [
  { 
    id: 'projects', 
    label: 'Проекты', 
    icon: <FolderIcon />, 
    path: '/projects' 
  },
  { 
    id: 'stages', 
    label: 'Этапы', 
    icon: <AssignmentIcon />, 
    path: '/stages' // Placeholder - can be implemented later
  },
  { 
    id: 'tasks', 
    label: 'Задачи', 
    icon: <TaskIcon />, 
    path: '/tasks' // Placeholder - can be implemented later
  },
  { 
    id: 'events', 
    label: 'События', 
    icon: <EventIcon />, 
    path: '/events' // Placeholder - can be implemented later
  },
  { 
    id: 'reports', 
    label: 'Отчёты', 
    icon: <AssessmentIcon />, 
    path: '/reports' // Placeholder - can be implemented later
  }
];

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => {
    if (path === '/projects') {
      return location.pathname.startsWith('/projects');
    }
    return location.pathname.startsWith(path);
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: SIDEBAR_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: SIDEBAR_WIDTH,
          boxSizing: 'border-box',
          borderRight: '1px solid rgba(0, 0, 0, 0.12)',
          top: HEADER_HEIGHT,
          height: `calc(100% - ${HEADER_HEIGHT}px)`,
        },
      }}
    >
      <Box sx={{ overflow: 'auto', mt: 1 }}>
        <List>
          {menuItems.map((item) => {
            const active = isActive(item.path);
            return (
              <ListItem key={item.id} disablePadding>
                <ListItemButton
                  selected={active}
                  onClick={() => handleNavigation(item.path)}
                  sx={{
                    '&.Mui-selected': {
                      backgroundColor: 'primary.main',
                      color: 'primary.contrastText',
                      '&:hover': {
                        backgroundColor: 'primary.dark',
                      },
                      '& .MuiListItemIcon-root': {
                        color: 'primary.contrastText',
                      },
                    },
                    '&:hover': {
                      backgroundColor: 'action.hover',
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      color: active ? 'primary.contrastText' : 'inherit',
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
};

export { SIDEBAR_WIDTH };
export default Sidebar;

