import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  TextField,
  Button,
  InputAdornment,
  Container
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import { useProjects } from '../context/ProjectsContext';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import UserAvatar from '../components/UserAvatar';

const ProjectsList = () => {
  const navigate = useNavigate();
  const { projects } = useProjects();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    if (!searchQuery) return projects;
    return projects.filter(project =>
      project.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [projects, searchQuery]);

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('ru-RU');
  };

  const columns = [
    {
      id: 'name',
      label: 'Название проекта',
      render: (row) => (
        <Typography
          variant="body2"
          sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 'medium' }}
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/projects/${row.id}`);
          }}
        >
          {row.name}
        </Typography>
      )
    },
    {
      id: 'company',
      label: 'Компания'
    },
    {
      id: 'manager',
      label: 'Руководитель проекта',
      render: (row) => <UserAvatar user={row.manager} size="small" />
    },
    {
      id: 'plannedStartDate',
      label: 'Планируемая дата начала',
      render: (row) => formatDate(row.plannedStartDate)
    },
    {
      id: 'plannedEndDate',
      label: 'Планируемая дата окончания',
      render: (row) => formatDate(row.plannedEndDate)
    },
    {
      id: 'status',
      label: 'Статус',
      render: (row) => <StatusBadge status={row.status} />
    }
  ];

  const handleCreateProject = () => {
    // TODO: Implement create project dialog
    console.log('Create project clicked');
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Проекты
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, mb: 3, alignItems: 'center' }}>
        <TextField
          placeholder="Поиск по названию проекта"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          sx={{ flex: 1, maxWidth: 400 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }}
        />
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreateProject}
        >
          Создать проект
        </Button>
      </Box>

      <DataTable
        columns={columns}
        rows={filteredProjects}
        onRowClick={(row) => navigate(`/projects/${row.id}`)}
      />
    </Container>
  );
};

export default ProjectsList;

