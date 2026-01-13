import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Container,
  Paper,
  Grid,
  Chip,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  Tab,
  Avatar,
  AvatarGroup,
  Stack
} from '@mui/material';
import { useProjects } from '../context/ProjectsContext';
import Breadcrumbs from '../components/Breadcrumbs';
import StatusBadge from '../components/StatusBadge';
import UserAvatar from '../components/UserAvatar';

const TaskDetails = () => {
  const { projectId, stageId, taskId } = useParams();
  const { getProjectById, getStageById, getTaskById } = useProjects();
  
  const task = getTaskById(taskId);
  const project = getProjectById(projectId);
  const stage = getStageById(stageId);

  const [activeTab, setActiveTab] = useState(0);

  // Mock data for missing fields - in real app this would come from API
  const taskExtended = task ? {
    ...task,
    // Participants (in addition to assignee)
    participants: [
      { id: '1', name: 'Иванов Иван Иванович', avatar: null },
      { id: '4', name: 'Козлова Елена Викторовна', avatar: null }
    ],
    // Actual dates
    actualStartDate: task.actualStartDate || null,
    actualEndDate: task.actualEndDate || null,
    // Planned dates with time
    plannedStartDateTime: task.plannedStartDateTime || `${task.startDate}T09:00:00`,
    plannedEndDateTime: task.plannedEndDateTime || `${task.endDate}T18:00:00`,
    // Deadline
    deadline: task.deadline || task.endDate,
    // Effort metrics
    totalEffort: task.totalEffort || task.plannedEffort,
    actualEffort: task.actualEffort || 0,
    usefulEffort: task.usefulEffort || 0,
    // Work results (completed work entries)
    workResults: task.workResults || [
      {
        id: '1',
        description: 'Разработана архитектура компонентов',
        attachments: [{ name: 'architecture.pdf', size: '2.5 MB' }],
        date: '2024-02-25',
        executor: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
        actualTime: 8,
        usefulTime: 7.5
      },
      {
        id: '2',
        description: 'Создана диаграмма взаимодействий',
        attachments: [],
        date: '2024-02-22',
        executor: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
        actualTime: 4,
        usefulTime: 4
      }
    ],
    // Additional data for tabs
    comments: task.comments || [],
    attachments: task.attachments || [],
    systemData: {
      created: '2024-02-16T10:30:00',
      modified: '2024-02-25T14:20:00',
      createdBy: { id: '1', name: 'Иванов Иван Иванович' },
      modifiedBy: { id: '3', name: 'Сидоров Алексей Петрович' }
    },
    accessRights: [
      { user: { id: '1', name: 'Иванов Иван Иванович' }, role: 'Владелец' },
      { user: { id: '3', name: 'Сидоров Алексей Петрович' }, role: 'Исполнитель' }
    ]
  } : null;

  if (!taskExtended || !project || !stage) {
    return (
      <Container>
        <Typography>Задача не найдена</Typography>
      </Container>
    );
  }

  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return '-';
    const date = new Date(dateTimeString);
    return date.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('ru-RU');
  };

  const isDeadlineOverdue = () => {
    if (!taskExtended.deadline) return false;
    return new Date(taskExtended.deadline) < new Date();
  };

  const breadcrumbsItems = [
    { label: 'Проекты', path: '/projects' },
    { label: project.name, path: `/projects/${projectId}` },
    { label: stage.name, path: `/projects/${projectId}/stages/${stageId}` },
    { label: taskExtended.title, path: `/projects/${projectId}/stages/${stageId}/tasks/${taskId}` }
  ];

  // Sort work results by date (latest first)
  const sortedWorkResults = [...taskExtended.workResults].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs items={breadcrumbsItems} />

      {/* Task Header */}
      <Paper elevation={0} sx={{ p: 3, mb: 3, border: '1px solid', borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3 }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h4" component="h1" sx={{ mb: 1, fontWeight: 600 }}>
              {taskExtended.title}
            </Typography>
            <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Проект:{' '}
                <Link 
                  to={`/projects/${projectId}`}
                  style={{ color: 'inherit', textDecoration: 'none' }}
                  onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                  onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                >
                  {project.name}
                </Link>
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Этап:{' '}
                <Link 
                  to={`/projects/${projectId}/stages/${stageId}`}
                  style={{ color: 'inherit', textDecoration: 'none' }}
                  onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                  onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                >
                  {stage.name}
                </Link>
              </Typography>
            </Stack>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
            <StatusBadge status={taskExtended.status} />
            <Chip
              label={isDeadlineOverdue() ? 'Просрочен' : 'В срок'}
              color={isDeadlineOverdue() ? 'error' : 'success'}
              size="small"
              variant="outlined"
            />
          </Box>
        </Box>
      </Paper>

      {/* Responsibility & Participants */}
      <Paper elevation={0} sx={{ p: 3, mb: 3, border: '1px solid', borderColor: 'divider' }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
              Ответственный
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <UserAvatar user={taskExtended.assignee} showName={true} size="medium" />
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
              Участники
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
              {taskExtended.participants && taskExtended.participants.length > 0 ? (
                <>
                  <AvatarGroup max={4}>
                    {taskExtended.participants.map((participant) => (
                      <Avatar
                        key={participant.id}
                        sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}
                        src={participant.avatar}
                      >
                        {participant.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </Avatar>
                    ))}
                  </AvatarGroup>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    {taskExtended.participants.map((participant) => (
                      <Typography key={participant.id} variant="body2">
                        {participant.name}
                      </Typography>
                    ))}
                  </Box>
                </>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  Нет участников
                </Typography>
              )}
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Task Timeline */}
      <Paper elevation={0} sx={{ p: 3, mb: 3, border: '1px solid', borderColor: 'divider' }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
              Плановые даты
            </Typography>
            <Box sx={{ mb: 2 }}>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                Начало
              </Typography>
              <Typography variant="body2" fontWeight="medium">
                {formatDateTime(taskExtended.plannedStartDateTime)}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                Окончание
              </Typography>
              <Typography variant="body2" fontWeight="medium">
                {formatDateTime(taskExtended.plannedEndDateTime)}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
              Фактические даты
            </Typography>
            <Box sx={{ mb: 2 }}>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                Начало
              </Typography>
              <Typography variant="body2" fontWeight="medium">
                {taskExtended.actualStartDate ? formatDate(taskExtended.actualStartDate) : '-'}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                Окончание
              </Typography>
              <Typography variant="body2" fontWeight="medium">
                {taskExtended.actualEndDate ? formatDate(taskExtended.actualEndDate) : '-'}
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Effort & Time Metrics */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 3, 
              border: '1px solid', 
              borderColor: 'divider',
              textAlign: 'center'
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 0.5 }}>
              {taskExtended.totalEffort}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Всего на задачу, ч
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 3, 
              border: '1px solid', 
              borderColor: 'divider',
              textAlign: 'center'
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 0.5 }}>
              {taskExtended.actualEffort}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Фактическое время, ч
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 3, 
              border: '1px solid', 
              borderColor: 'divider',
              textAlign: 'center'
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 0.5 }}>
              {taskExtended.usefulEffort}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Полезное время, ч
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Task Description */}
      <Paper elevation={0} sx={{ p: 3, mb: 3, border: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          Описание задачи
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            whiteSpace: 'pre-wrap',
            color: 'text.primary',
            lineHeight: 1.6
          }}
        >
          {taskExtended.description || 'Описание отсутствует'}
        </Typography>
      </Paper>

      {/* Work Results */}
      <Paper 
        elevation={0} 
        sx={{ 
          p: 3, 
          mb: 3, 
          border: '1px solid', 
          borderColor: 'divider',
          bgcolor: 'success.light',
          backgroundColor: 'rgba(76, 175, 80, 0.05)'
        }}
      >
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          Выполненные работы
        </Typography>
        {sortedWorkResults.length > 0 ? (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Описание работы</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Вложения</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Дата работы</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Исполнитель</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>Фактическое время, ч</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>Полезное время, ч</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sortedWorkResults.map((work) => (
                  <TableRow key={work.id}>
                    <TableCell>{work.description}</TableCell>
                    <TableCell>
                      {work.attachments && work.attachments.length > 0 ? (
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                          {work.attachments.map((att, idx) => (
                            <Typography 
                              key={idx} 
                              variant="body2" 
                              color="primary"
                              sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
                            >
                              {att.name}
                            </Typography>
                          ))}
                        </Box>
                      ) : (
                        <Typography variant="body2" color="text.secondary">-</Typography>
                      )}
                    </TableCell>
                    <TableCell>{formatDate(work.date)}</TableCell>
                    <TableCell>
                      <UserAvatar user={work.executor} showName={true} size="small" />
                    </TableCell>
                    <TableCell align="right">{work.actualTime}</TableCell>
                    <TableCell align="right">{work.usefulTime}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Typography variant="body2" color="text.secondary">
            Нет выполненных работ
          </Typography>
        )}
      </Paper>

      {/* Additional Information Tabs */}
      <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider' }}>
        <Tabs 
          value={activeTab} 
          onChange={(e, newValue) => setActiveTab(newValue)}
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Дополнительная информация" />
          <Tab label="Комментарии" />
          <Tab label="Аналитика времени" />
          <Tab label="Файлы задачи" />
          <Tab label="Системные данные" />
          <Tab label="Права доступа" />
        </Tabs>

        <Box sx={{ p: 3 }}>
          {activeTab === 0 && (
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Идентификатор
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                {taskExtended.identifier}
              </Typography>
              {taskExtended.priority && (
                <>
                  <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                    Приоритет
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <StatusBadge status={taskExtended.priority} />
                  </Box>
                </>
              )}
            </Box>
          )}

          {activeTab === 1 && (
            <Box>
              {taskExtended.comments && taskExtended.comments.length > 0 ? (
                <Box>
                  {taskExtended.comments.map((comment, index) => (
                    <Box key={index} sx={{ mb: 2, pb: 2, borderBottom: 1, borderColor: 'divider' }}>
                      <Typography variant="body2" fontWeight="medium" sx={{ mb: 0.5 }}>
                        {comment.author || 'Пользователь'}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {comment.text}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  Нет комментариев
                </Typography>
              )}
            </Box>
          )}

          {activeTab === 2 && (
            <Box>
              <Typography variant="body2" color="text.secondary">
                Графики и аналитика времени будут отображаться здесь
              </Typography>
            </Box>
          )}

          {activeTab === 3 && (
            <Box>
              {taskExtended.attachments && taskExtended.attachments.length > 0 ? (
                <Box>
                  {taskExtended.attachments.map((file, index) => (
                    <Box key={index} sx={{ mb: 1 }}>
                      <Typography 
                        variant="body2" 
                        color="primary"
                        sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
                      >
                        {file.name} {file.size && `(${file.size})`}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  Нет прикрепленных файлов
                </Typography>
              )}
            </Box>
          )}

          {activeTab === 4 && (
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Создано
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                {formatDateTime(taskExtended.systemData.created)} {' '}
                {taskExtended.systemData.createdBy.name}
              </Typography>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Изменено
              </Typography>
              <Typography variant="body2">
                {formatDateTime(taskExtended.systemData.modified)} {' '}
                {taskExtended.systemData.modifiedBy.name}
              </Typography>
            </Box>
          )}

          {activeTab === 5 && (
            <Box>
              {taskExtended.accessRights && taskExtended.accessRights.length > 0 ? (
                <Box>
                  {taskExtended.accessRights.map((right, index) => (
                    <Box key={index} sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <UserAvatar user={right.user} showName={true} size="small" />
                      <Chip label={right.role} size="small" variant="outlined" />
                    </Box>
                  ))}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  Нет данных о правах доступа
                </Typography>
              )}
            </Box>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default TaskDetails;
