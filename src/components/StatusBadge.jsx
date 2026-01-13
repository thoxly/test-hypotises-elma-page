import { Chip } from '@mui/material';

const getStatusColor = (status) => {
  const statusColors = {
    'В работе': 'primary',
    'Планирование': 'info',
    'Завершен': 'success',
    'Ожидание': 'warning',
    'Ожидание выполнения': 'warning',
    'Проверка': 'secondary',
    'Выполнено': 'success',
    'Высокий': 'error',
    'Средний': 'warning',
    'Низкий': 'default'
  };
  return statusColors[status] || 'default';
};

const StatusBadge = ({ status, size = 'small' }) => {
  return (
    <Chip
      label={status}
      color={getStatusColor(status)}
      size={size}
      variant="outlined"
    />
  );
};

export default StatusBadge;

