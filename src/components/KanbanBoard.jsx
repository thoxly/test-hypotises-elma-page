import { Box, Card, CardContent, Typography, Chip, Paper } from '@mui/material';
import StatusBadge from './StatusBadge';
import UserAvatar from './UserAvatar';

const KanbanBoard = ({ tasks, onTaskClick }) => {
  const columns = [
    { id: 'Ожидание выполнения', status: 'Ожидание выполнения' },
    { id: 'В работе', status: 'В работе' },
    { id: 'Проверка', status: 'Проверка' },
    { id: 'Выполнено', status: 'Выполнено' }
  ];

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'Высокий': 'error',
      'Средний': 'warning',
      'Низкий': 'info'
    };
    return colors[priority] || 'default';
  };

  return (
    <Box sx={{ display: 'flex', gap: 2, overflowX: 'auto', pb: 2 }}>
      {columns.map((column) => {
        const columnTasks = getTasksByStatus(column.status);
        return (
          <Box
            key={column.id}
            sx={{
              minWidth: 280,
              flex: 1,
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <Paper
              elevation={1}
              sx={{
                p: 1.5,
                mb: 1,
                bgcolor: 'grey.100',
                textAlign: 'center'
              }}
            >
              <Typography variant="subtitle2" fontWeight="bold">
                {column.id}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {columnTasks.length} задач
              </Typography>
            </Paper>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, flex: 1 }}>
              {columnTasks.map((task) => (
                <Card
                  key={task.id}
                  sx={{
                    cursor: 'pointer',
                    '&:hover': {
                      boxShadow: 3,
                      transform: 'translateY(-2px)',
                      transition: 'all 0.2s'
                    }
                  }}
                  onClick={() => onTaskClick && onTaskClick(task)}
                >
                  <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                    <Box sx={{ mb: 1 }}>
                      <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                        {task.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {task.identifier}
                      </Typography>
                    </Box>
                    {task.priority && (
                      <Chip
                        label={task.priority}
                        size="small"
                        color={getPriorityColor(task.priority)}
                        sx={{ mb: 1, height: 20, fontSize: '0.7rem' }}
                      />
                    )}
                    {task.assignee && (
                      <UserAvatar user={task.assignee} size="small" />
                    )}
                  </CardContent>
                </Card>
              ))}
              {columnTasks.length === 0 && (
                <Box
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    color: 'text.secondary',
                    border: '2px dashed',
                    borderColor: 'grey.300',
                    borderRadius: 1
                  }}
                >
                  <Typography variant="caption">Нет задач</Typography>
                </Box>
              )}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};

export default KanbanBoard;

