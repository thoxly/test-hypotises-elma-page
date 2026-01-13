import { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Container,
  Paper,
  Grid,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  Divider,
  Stack
} from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { useProjects } from '../context/ProjectsContext';
import Breadcrumbs from '../components/Breadcrumbs';
import StatusBadge from '../components/StatusBadge';
import UserAvatar from '../components/UserAvatar';

const StageDetails = () => {
  const { projectId, stageId } = useParams();
  const navigate = useNavigate();
  const { getProjectById, getStageById, getTasksByStageId } = useProjects();
  const [sortBy, setSortBy] = useState('title');
  const [sortDirection, setSortDirection] = useState('asc');

  const project = getProjectById(projectId);
  const stage = getStageById(stageId);
  const allTasks = getTasksByStageId(stageId);

  if (!project || !stage) {
    return (
      <Container>
        <Typography>Проект или этап не найден</Typography>
      </Container>
    );
  }

  // Format date with time
  const formatDateTime = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Format date only
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  // Format date range for tasks
  const formatDateRange = (startDate, endDate) => {
    if (!startDate && !endDate) return '-';
    if (!startDate) return `→ ${formatDate(endDate)}`;
    if (!endDate) return `${formatDate(startDate)} →`;
    return `${formatDate(startDate)} → ${formatDate(endDate)}`;
  };

  // Get deadline status
  const getDeadlineStatus = () => {
    const deadline = stage.deadline || stage.endDate;
    if (!deadline) return null;
    const deadlineDate = new Date(deadline);
    const now = new Date();
    const isOverdue = deadlineDate < now && stage.status !== 'Завершен';
    return {
      label: isOverdue ? 'Просрочен' : 'В срок',
      color: isOverdue ? 'error' : 'success'
    };
  };

  // Get participants (all unique assignees from tasks + responsible)
  const participants = useMemo(() => {
    const participantSet = new Set();
    const participantMap = new Map();
    
    // Add responsible
    if (stage.responsible) {
      participantSet.add(JSON.stringify(stage.responsible));
      participantMap.set(stage.responsible.id, stage.responsible);
    }
    
    // Add task assignees
    allTasks.forEach(task => {
      if (task.assignee && !participantMap.has(task.assignee.id)) {
        participantSet.add(JSON.stringify(task.assignee));
        participantMap.set(task.assignee.id, task.assignee);
      }
    });
    
    return Array.from(participantMap.values());
  }, [stage.responsible, allTasks]);

  // Sort tasks
  const sortedTasks = useMemo(() => {
    const sorted = [...allTasks];
    sorted.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'title':
          aValue = a.title || '';
          bValue = b.title || '';
          break;
        case 'status':
          aValue = a.status || '';
          bValue = b.status || '';
          break;
        case 'assignee':
          aValue = a.assignee?.name || '';
          bValue = b.assignee?.name || '';
          break;
        case 'startDate':
          aValue = a.startDate ? new Date(a.startDate).getTime() : 0;
          bValue = b.startDate ? new Date(b.startDate).getTime() : 0;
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
    
    return sorted;
  }, [allTasks, sortBy, sortDirection]);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortDirection('asc');
    }
  };

  const handleTaskClick = (task) => {
    navigate(`/projects/${projectId}/stages/${stageId}/tasks/${task.id}`);
  };

  const deadlineStatus = getDeadlineStatus();
  
  // Get stage data with fallbacks
  const stageCategory = stage.category || project.category;
  const stageDescription = stage.description || '';
  const stageClosureComment = stage.closureComment || '';
  const relatedWishes = stage.relatedWishes || project.relatedWishes || [];
  
  // Effort metrics
  const totalEffort = stage.totalEffort || 0;
  const plannedEffort = stage.plannedEffort || 0;
  const actualEffort = stage.actualEffort || 0;
  const usefulEffort = stage.usefulEffort || 0;
  
  // Dates
  const plannedStartDate = stage.plannedStartDate || stage.startDate;
  const plannedEndDate = stage.plannedEndDate || stage.endDate;
  const actualStartDate = stage.actualStartDate;
  const actualEndDate = stage.actualEndDate;

  const breadcrumbsItems = [
    { label: 'Проекты', path: '/projects' },
    { label: project.name, path: `/projects/${projectId}` },
    { label: stage.name, path: `/projects/${projectId}/stages/${stageId}` }
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs items={breadcrumbsItems} />

      {/* Stage Header */}
      <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              {stage.name}
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mt: 1, flexWrap: 'wrap' }}>
              <Typography variant="body2" color="text.secondary">
                Проект:{' '}
                <Link
                  to={`/projects/${projectId}`}
                  style={{ color: 'inherit', textDecoration: 'none' }}
                >
                  <Typography
                    component="span"
                    variant="body2"
                    sx={{ color: 'primary.main', '&:hover': { textDecoration: 'underline' } }}
                  >
                    {project.name}
                  </Typography>
                </Link>
              </Typography>
              {stageCategory && (
                <Chip
                  label={stageCategory.name}
                  size="small"
                  variant="outlined"
                  component={Link}
                  to="#"
                  clickable
                  sx={{ textDecoration: 'none' }}
                />
              )}
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
            <StatusBadge status={stage.status} />
            {deadlineStatus && (
              <Chip
                label={deadlineStatus.label}
                color={deadlineStatus.color}
                size="small"
                variant="outlined"
              />
            )}
          </Box>
        </Box>
      </Paper>

      {/* Responsibility & Participants */}
      <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Ответственный:
            </Typography>
            <Box
              onClick={() => stage.responsible && navigate(`/users/${stage.responsible.id}`)}
              sx={{ cursor: stage.responsible ? 'pointer' : 'default', display: 'inline-block' }}
            >
              <UserAvatar user={stage.responsible} size="medium" />
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Участники:
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
              {participants.length > 0 ? (
                participants.map((participant) => (
                  <Box
                    key={participant.id}
                    onClick={() => navigate(`/users/${participant.id}`)}
                    sx={{ cursor: 'pointer' }}
                  >
                    <UserAvatar user={participant} size="small" />
                  </Box>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary">
                  Нет участников
                </Typography>
              )}
            </Stack>
          </Grid>
        </Grid>
      </Paper>

      {/* Stage Timeline */}
      <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Сроки этапа
        </Typography>
        <Grid container spacing={3} sx={{ mt: 1 }}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Плановые даты
            </Typography>
            <Box sx={{ mt: 1 }}>
              <Typography variant="body2">
                <strong>Начало:</strong> {formatDateTime(plannedStartDate)}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                <strong>Окончание:</strong> {formatDateTime(plannedEndDate)}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Фактические даты
            </Typography>
            <Box sx={{ mt: 1 }}>
              <Typography variant="body2">
                <strong>Начало:</strong> {formatDateTime(actualStartDate)}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                <strong>Окончание:</strong> {formatDateTime(actualEndDate)}
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Effort & Performance Metrics */}
      <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Трудоёмкость
        </Typography>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center', p: 2 }}>
              <Typography variant="h4" fontWeight="bold">
                {totalEffort}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Всего на этап, ч
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center', p: 2 }}>
              <Typography variant="h4" fontWeight="bold">
                {plannedEffort}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Распланированная, ч
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center', p: 2 }}>
              <Typography variant="h4" fontWeight="bold" color={actualEffort > plannedEffort ? 'error.main' : 'text.primary'}>
                {actualEffort}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Фактическая, ч
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center', p: 2 }}>
              <Typography variant="h4" fontWeight="bold">
                {usefulEffort}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Полезная, ч
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Stage Description */}
      {stageDescription && (
        <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Описание этапа
          </Typography>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', mt: 1 }}>
            {stageDescription}
          </Typography>
        </Paper>
      )}

      {/* Closure Comment */}
      {stageClosureComment && (
        <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Комментарий при закрытии этапа
          </Typography>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', mt: 1 }}>
            {stageClosureComment}
          </Typography>
        </Paper>
      )}

      {/* Relations */}
      <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>
              Связанные пожелания
            </Typography>
            {relatedWishes.length > 0 ? (
              <Stack spacing={1} sx={{ mt: 1 }}>
                {relatedWishes.map((wish) => (
                  <Chip
                    key={wish.id}
                    label={wish.title}
                    size="small"
                    variant="outlined"
                    component={Link}
                    to="#"
                    clickable
                    sx={{ justifyContent: 'flex-start', textDecoration: 'none' }}
                  />
                ))}
              </Stack>
            ) : (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Нет связанных пожеланий
              </Typography>
            )}
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>
              Категория этапа
            </Typography>
            {stageCategory ? (
              <Chip
                label={stageCategory.name}
                size="medium"
                variant="outlined"
                component={Link}
                to="#"
                clickable
                sx={{ mt: 1, textDecoration: 'none' }}
              />
            ) : (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Категория не указана
              </Typography>
            )}
          </Grid>
        </Grid>
      </Paper>

      {/* Stage Tasks */}
      <Paper elevation={1} sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">
            Задачи этапа
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <FormControl size="small" sx={{ minWidth: 200 }}>
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                displayEmpty
              >
                <MenuItem value="title">По названию</MenuItem>
                <MenuItem value="status">По статусу</MenuItem>
                <MenuItem value="assignee">По ответственному</MenuItem>
                <MenuItem value="startDate">По дате начала</MenuItem>
                <MenuItem value="effort">По трудоёмкости</MenuItem>
              </Select>
            </FormControl>
            <IconButton
              size="small"
              onClick={() => setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')}
            >
              {sortDirection === 'asc' ? <ArrowUpwardIcon /> : <ArrowDownwardIcon />}
            </IconButton>
            <Button
              variant="outlined"
              onClick={() => {
                // TODO: Implement request changes
                console.log('Request changes clicked');
              }}
            >
              Запросить изменения
            </Button>
          </Box>
        </Box>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{ fontWeight: 600, cursor: 'pointer' }}
                  onClick={() => handleSort('title')}
                >
                  Задача
                  {sortBy === 'title' && (
                    sortDirection === 'asc' ? <ArrowUpwardIcon sx={{ fontSize: 16, ml: 0.5, verticalAlign: 'middle' }} /> :
                    <ArrowDownwardIcon sx={{ fontSize: 16, ml: 0.5, verticalAlign: 'middle' }} />
                  )}
                </TableCell>
                <TableCell
                  sx={{ fontWeight: 600, cursor: 'pointer' }}
                  onClick={() => handleSort('status')}
                >
                  Статус
                  {sortBy === 'status' && (
                    sortDirection === 'asc' ? <ArrowUpwardIcon sx={{ fontSize: 16, ml: 0.5, verticalAlign: 'middle' }} /> :
                    <ArrowDownwardIcon sx={{ fontSize: 16, ml: 0.5, verticalAlign: 'middle' }} />
                  )}
                </TableCell>
                <TableCell
                  sx={{ fontWeight: 600, cursor: 'pointer' }}
                  onClick={() => handleSort('assignee')}
                >
                  Ответственный
                  {sortBy === 'assignee' && (
                    sortDirection === 'asc' ? <ArrowUpwardIcon sx={{ fontSize: 16, ml: 0.5, verticalAlign: 'middle' }} /> :
                    <ArrowDownwardIcon sx={{ fontSize: 16, ml: 0.5, verticalAlign: 'middle' }} />
                  )}
                </TableCell>
                <TableCell
                  sx={{ fontWeight: 600, cursor: 'pointer' }}
                  onClick={() => handleSort('startDate')}
                >
                  Период
                  {sortBy === 'startDate' && (
                    sortDirection === 'asc' ? <ArrowUpwardIcon sx={{ fontSize: 16, ml: 0.5, verticalAlign: 'middle' }} /> :
                    <ArrowDownwardIcon sx={{ fontSize: 16, ml: 0.5, verticalAlign: 'middle' }} />
                  )}
                </TableCell>
                <TableCell
                  align="right"
                  sx={{ fontWeight: 600, cursor: 'pointer' }}
                  onClick={() => handleSort('effort')}
                >
                  Трудоёмкость, ч
                  {sortBy === 'effort' && (
                    sortDirection === 'asc' ? <ArrowUpwardIcon sx={{ fontSize: 16, ml: 0.5, verticalAlign: 'middle' }} /> :
                    <ArrowDownwardIcon sx={{ fontSize: 16, ml: 0.5, verticalAlign: 'middle' }} />
                  )}
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sortedTasks.length > 0 ? (
                sortedTasks.map((task) => (
                  <TableRow
                    key={task.id}
                    hover
                    sx={{ cursor: 'pointer' }}
                    onClick={() => handleTaskClick(task)}
                  >
                    <TableCell>
                      <Typography
                        component="span"
                        variant="body2"
                        sx={{
                          color: 'primary.main',
                          fontWeight: 'medium',
                          '&:hover': { textDecoration: 'underline' }
                        }}
                      >
                        {task.title}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={task.status} />
                    </TableCell>
                    <TableCell>
                      {task.assignee ? (
                        <UserAvatar user={task.assignee} size="small" />
                      ) : (
                        <Typography variant="body2" color="text.secondary">-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {formatDateRange(task.startDate, task.endDate)}
                    </TableCell>
                    <TableCell align="right">
                      {task.plannedEffort || 0}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                    <Typography variant="body2" color="text.secondary">
                      Нет задач
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
};

export default StageDetails;

