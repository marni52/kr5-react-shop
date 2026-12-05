import { Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <main className="app-main">
      <Paper sx={{ p: { xs: 3, md: 5 }, display: 'grid', gap: 2 }}>
        <Typography variant="h4" component="h2">
          Учебный интернет-магазин на React
        </Typography>
        <Typography color="text.secondary">
          Это SPA-версия интернет-магазина, который раньше был сделан на HTML,
          CSS и JavaScript. Здесь можно посмотреть каталог, открыть страницу
          товара и оставить заявку.
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button component={Link} to="/catalog" variant="contained">
            Перейти в каталог
          </Button>
          <Button component={Link} to="/order" variant="outlined">
            Оставить заявку
          </Button>
        </Stack>
      </Paper>
    </main>
  );
}

export default HomePage;
