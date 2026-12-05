import { Button, Paper, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <main className="app-main">
      <Paper sx={{ p: 3, display: 'grid', gap: 2, justifyItems: 'start' }}>
        <Typography variant="h5" component="h2">
          Страница не найдена
        </Typography>
        <Typography>
          Возможно, адрес был введён неправильно или такой страницы больше нет.
        </Typography>
        <Button component={Link} to="/" variant="contained">
          Вернуться на главную
        </Button>
      </Paper>
    </main>
  );
}

export default NotFoundPage;
