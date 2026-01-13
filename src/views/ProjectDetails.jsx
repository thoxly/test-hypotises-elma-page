import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Container,
  Paper,
  Grid,
  Chip,
  Select,
  MenuItem,
  FormControl,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton
} from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { useProjects } from '../context/ProjectsContext';
import Breadcrumbs from '../components/Breadcrumbs';
import StatusBadge from '../components/StatusBadge';
import UserAvatar from '../components/UserAvatar';

const ProjectDetails = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { getProjectById, getStagesByProjectId } = useProjects();
  const [sortBy, setSortBy] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');

  const project = getProjectById(projectId);
  let stages = getStagesByProjectId(projectId);

  if (!project) {
    return (
      <Container>
        <Typography>Проект не найден</Typography>
      </Container>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const formatDateRange = (startDate, endDate) => {
    if (!startDate && !endDate) return '-';
    if (!startDate) return `→ ${formatDate(endDate)}`;
    if (!endDate) return `${formatDate(startDate)} →`;
    return `${formatDate(startDate)} → ${formatDate(endDate)}`;
  };

  const getDeadlineStatus = () => {
    if (!project.deadline) return null;
    const deadline = new Date(project.deadline);
    const now = new Date();
    const isOverdue = deadline < now && project.status !== 'Завершен';
    return {
      label: isOverdue ? 'Просрочен' : 'В срок',
      color: isOverdue ? 'error' : 'success'
    };
  };

  const deadlineStatus = getDeadlineStatus();

  // Sort stages
  stages = [...stages].sort((a, b) => {
    let aValue, bValue;
    switch (sortBy) {
      case 'name':
        aValue = a.name.toLowerCase();
        bValue = b.name.toLowerCase();
        break;
      case 'responsible':
        aValue = a.responsible?.name?.toLowerCase() || '';
        bValue = b.responsible?.name?.toLowerCase() || '';
        break;
      case 'status':
        aValue = a.status;
        bValue = b.status;
        break;
      case 'period':
        aValue = a.startDate || '';
        bValue = b.startDate || '';
        break;
      case 'effort':
        aValue = a.plannedEffort || 0;
        bValue = b.plannedEffort || 0;
        break;
      default:
        return 0;
    }

    if (typeof aValue === 'string') {
      return sortDirection === 'asc'
        ? aValue.localeCompare(bValue, 'ru')
        : bValue.localeCompare(aValue, 'ru');
    } else {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    }
  });

  const handleSortChange = (newSortBy) => {
    if (sortBy === newSortBy) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(newSortBy);
      setSortDirection('asc');
    }
  };

  const breadcrumbsItems = [
    { label: 'Проекты', path: '/projects' },
    { label: project.name, path: `/projects/${projectId}` }
  ];

  const handleManagerClick = () => {
    // Navigate to user profile or manager details
    console.log('Manager clicked:', project.manager.id);
  };

  const handleCategoryClick = () => {
    // Navigate to category or filter by category
    console.log('Category clicked:', project.category?.id);
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Breadcrumbs items={breadcrumbsItems} />

      {/* Project Header */}
      <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ flex: 1, minWidth: '300px' }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 600 }}>
              {project.name}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 1.5, alignItems: 'center' }}>
              <Box
                sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}
                onClick={handleManagerClick}
              >
                <UserAvatar user={project.manager} size="small" showName={true} />
              </Box>
              {project.category && (
                <Chip
                  label={project.category.name}
                  size="small"
                  variant="outlined"
                  color="primary"
                  onClick={handleCategoryClick}
                  sx={{ cursor: 'pointer' }}
                />
              )}
            </Box>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1.5 }}>
            <StatusBadge status={project.status} />
            {deadlineStatus && (
              <Chip
                label={deadlineStatus.label}
                size="small"
                color={deadlineStatus.color}
                variant="outlined"
              />
            )}
          </Box>
        </Box>
      </Paper>

      {/* Project Timeline */}
      <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Плановые даты
            </Typography>
            <Box sx={{ mt: 1 }}>
              <Typography variant="body2" sx={{ mb: 0.5 }}>
                <strong>Начало:</strong> {formatDate(project.plannedStartDate)}
              </Typography>
              <Typography variant="body2">
                <strong>Окончание:</strong> {formatDate(project.plannedEndDate)}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Фактические даты
            </Typography>
            <Box sx={{ mt: 1 }}>
              <Typography variant="body2" sx={{ mb: 0.5 }}>
                <strong>Начало:</strong> {formatDate(project.actualStartDate)}
              </Typography>
              <Typography variant="body2">
                <strong>Окончание:</strong> {formatDate(project.actualEndDate)}
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Effort & Performance Metrics */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={1} sx={{ p: 2.5, textAlign: 'center' }}>
            <Typography variant="h4" component="div" sx={{ fontWeight: 600, mb: 0.5 }}>
              {project.totalEffort || 0}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Всего на проект
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={1} sx={{ p: 2.5, textAlign: 'center' }}>
            <Typography variant="h4" component="div" sx={{ fontWeight: 600, mb: 0.5 }}>
              {project.plannedEffort || 0}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Распланированная
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={1} sx={{ p: 2.5, textAlign: 'center' }}>
            <Typography variant="h4" component="div" sx={{ fontWeight: 600, mb: 0.5 }}>
              {project.actualEffort || 0}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Фактическая
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={1} sx={{ p: 2.5, textAlign: 'center' }}>
            <Typography variant="h4" component="div" sx={{ fontWeight: 600, mb: 0.5 }}>
              {project.usefulEffort || 0}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Полезная
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Project Description */}
      {project.description && (
        <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" component="h2" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
            Описание проекта
          </Typography>
          <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', color: 'text.primary' }}>
            {project.description}
          </Typography>
        </Paper>
      )}

      {/* Closure Comment */}
      {project.closureComment && (
        <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" component="h2" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
            Комментарий при закрытии проекта
          </Typography>
          <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', color: 'text.primary' }}>
            {project.closureComment}
          </Typography>
        </Paper>
      )}

      {/* Relations & Classification */}
      <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
              Связанные пожелания
            </Typography>
            {project.relatedWishes && project.relatedWishes.length > 0 ? (
              <Box>
                {project.relatedWishes.map((wish) => (
                  <Typography
                    key={wish.id}
                    component="button"
                    variant="body2"
                    onClick={() => console.log('Wish clicked:', wish.id)}
                    sx={{
                      display: 'block',
                      mb: 1,
                      textAlign: 'left',
                      cursor: 'pointer',
                      color: 'primary.main',
                      border: 'none',
                      background: 'none',
                      padding: 0,
                      '&:hover': { textDecoration: 'underline' }
                    }}
                  >
                    {wish.title}
                  </Typography>
                ))}
              </Box>
            ) : (
              <Typography variant="body2" color="text.secondary">
                Нет связанных пожеланий
              </Typography>
            )}
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
              Категория проекта
            </Typography>
            {project.category ? (
              <Chip
                label={project.category.name}
                size="medium"
                variant="outlined"
                color="primary"
                onClick={handleCategoryClick}
                sx={{ cursor: 'pointer' }}
              />
            ) : (
              <Typography variant="body2" color="text.secondary">
                Категория не указана
              </Typography>
            )}
          </Grid>
        </Grid>
      </Paper>

      {/* Project Stages */}
      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
          Этапы проекта
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <Select
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
              displayEmpty
            >
              <MenuItem value="name">Этап</MenuItem>
              <MenuItem value="responsible">Ответственный</MenuItem>
              <MenuItem value="status">Статус</MenuItem>
              <MenuItem value="period">Период</MenuItem>
              <MenuItem value="effort">Трудоёмкость</MenuItem>
            </Select>
          </FormControl>
          <IconButton
            size="small"
            onClick={() => setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')}
            aria-label="toggle sort direction"
          >
            {sortDirection === 'asc' ? <ArrowUpwardIcon /> : <ArrowDownwardIcon />}
          </IconButton>
        </Box>
      </Box>

      <TableContainer component={Paper} elevation={1}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Этап</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Ответственный</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Статус</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Период</TableCell>
              <TableCell align="right" sx={{ fontWeight: 600 }}>Трудоёмкость, ч.</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {stages.length > 0 ? (
              stages.map((stage) => (
                <TableRow
                  key={stage.id}
                  hover
                  sx={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/projects/${projectId}/stages/${stage.id}`)}
                >
                  <TableCell>
                    <Typography
                      component="button"
                      variant="body2"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/projects/${projectId}/stages/${stage.id}`);
                      }}
                      sx={{
                        color: 'primary.main',
                        fontWeight: 'medium',
                        textDecoration: 'none',
                        border: 'none',
                        background: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        '&:hover': { textDecoration: 'underline' }
                      }}
                    >
                      {stage.name}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <UserAvatar user={stage.responsible} size="small" />
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={stage.status} />
                  </TableCell>
                  <TableCell>
                    {formatDateRange(stage.startDate, stage.endDate)}
                  </TableCell>
                  <TableCell align="right">
                    {stage.plannedEffort || 0}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    Нет этапов
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default ProjectDetails;
