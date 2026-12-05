import { Alert, Button, Paper, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <main className="app-main">
      <Paper sx={{ p: 3, display: 'grid', gap: 2, justifyItems: 'start' }}>
        <Typography variant="h5" component="h2">
          Корзина
        </Typography>
        <Alert severity="info">
          Пока это заготовка. Полная корзина будет сделана в КР №5.
        </Alert>
        <Button component={Link} to="/catalog" variant="contained">
          Вернуться в каталог
        </Button>
      </Paper>
    </main>
  );
}

export default CartPage;
