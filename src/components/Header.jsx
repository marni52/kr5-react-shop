import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { AppBar, Badge, Box, Button, Toolbar, Typography } from '@mui/material';
import { NavLink, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Главная' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/order', label: 'Заявка' },
  { to: '/cart', label: 'Корзина' }
];

function Header({ cartCount }) {
  const { pathname } = useLocation();

  // NavLink сам ставит класс active, но variant у Button нужно задать вручную
  function isActive(path) {
    return path === '/' ? pathname === '/' : pathname.startsWith(path);
  }

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, py: 1 }}>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="h1">
            React Shop
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            Учебный интернет-магазин цифровой техники
          </Typography>
        </Box>

        <Box component="nav" aria-label="Основная навигация" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {navItems.map((item) => (
            <Button
              key={item.to}
              component={NavLink}
              to={item.to}
              end={item.to === '/'}
              color="inherit"
              variant={isActive(item.to) ? 'outlined' : 'text'}
              startIcon={
                item.to === '/cart' ? (
                  <Badge badgeContent={cartCount} color="secondary">
                    <ShoppingCartIcon />
                  </Badge>
                ) : undefined
              }
              aria-label={
                item.to === '/cart' ? `Корзина, товаров: ${cartCount}` : undefined
              }
            >
              {item.label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
