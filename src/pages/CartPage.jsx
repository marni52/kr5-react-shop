import { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import RemoveIcon from '@mui/icons-material/Remove';
import {
  Alert,
  Box,
  Button,
  Divider,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';
import {
  changeQuantity,
  formatPrice,
  getCartCount,
  getCartSubtotal,
  getCartTotal,
  getPromoDiscount,
  MAX_QUANTITY,
  removeFromCart
} from '../utils/cartUtils';

function CartPage({ cart, setCart }) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoCode, setPromoCode] = useLocalStorage('kr5-react-shop-promo', '');

  const discountPercent = getPromoDiscount(promoCode);
  const subtotal = getCartSubtotal(cart);
  const total = getCartTotal(cart, discountPercent);

  function handleApplyPromo(event) {
    event.preventDefault();

    if (getPromoDiscount(promoInput) === 0) {
      setPromoError('Такого промокода нет.');
      return;
    }

    setPromoCode(promoInput.trim().toUpperCase());
    setPromoInput('');
    setPromoError('');
  }

  if (cart.length === 0) {
    return (
      <main className="app-main">
        <Paper sx={{ p: 3, display: 'grid', gap: 2, justifyItems: 'start' }}>
          <Typography variant="h5" component="h2">
            Корзина
          </Typography>
          <Alert severity="info">Корзина пуста. Добавьте товары из каталога.</Alert>
          <Button component={Link} to="/catalog" variant="contained">
            Перейти в каталог
          </Button>
        </Paper>
      </main>
    );
  }

  return (
    <main className="app-main">
      <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
        Корзина
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 320px' },
          gap: 3,
          alignItems: 'start'
        }}
      >
        <Stack spacing={2} component="ul" sx={{ m: 0, p: 0, listStyle: 'none' }}>
          {cart.map((item) => (
            <Paper
              key={item.id}
              component="li"
              sx={{
                p: 2,
                display: 'grid',
                gridTemplateColumns: { xs: 'auto 1fr', sm: '80px 1fr auto auto' },
                gap: 2,
                alignItems: 'center'
              }}
            >
              <Box
                component="img"
                src={item.image}
                alt=""
                sx={{ width: { xs: 64, sm: '100%' }, aspectRatio: '1', objectFit: 'cover', borderRadius: 1 }}
              />

              <Box>
                <Typography
                  component={Link}
                  to={`/catalog/${item.id}`}
                  sx={{ color: 'inherit', fontWeight: 600 }}
                >
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {formatPrice(item.price)} за шт.
                </Typography>
              </Box>

              <Stack direction="row" sx={{ alignItems: 'center' }}>
                <IconButton
                  aria-label={`Уменьшить количество: ${item.title}`}
                  onClick={() => setCart(changeQuantity(cart, item.id, item.quantity - 1))}
                >
                  <RemoveIcon />
                </IconButton>
                <Typography sx={{ minWidth: 24, textAlign: 'center' }}>
                  {item.quantity}
                </Typography>
                <IconButton
                  aria-label={`Увеличить количество: ${item.title}`}
                  disabled={item.quantity >= MAX_QUANTITY}
                  onClick={() => setCart(changeQuantity(cart, item.id, item.quantity + 1))}
                >
                  <AddIcon />
                </IconButton>
              </Stack>

              <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'flex-end', gap: 1 }}>
                <Typography sx={{ fontWeight: 600, minWidth: 90, textAlign: 'right' }}>
                  {formatPrice(item.price * item.quantity)}
                </Typography>
                <IconButton
                  aria-label={`Удалить из корзины: ${item.title}`}
                  onClick={() => setCart(removeFromCart(cart, item.id))}
                >
                  <DeleteIcon />
                </IconButton>
              </Stack>
            </Paper>
          ))}
        </Stack>

        <Paper sx={{ p: 2, display: 'grid', gap: 2 }}>
          <Typography variant="h6" component="h3">
            Итого
          </Typography>

          <Typography>Товаров: {getCartCount(cart)}</Typography>
          <Typography>Сумма: {formatPrice(subtotal)}</Typography>

          {discountPercent > 0 && (
            <Alert
              severity="success"
              action={
                <Button color="inherit" size="small" onClick={() => setPromoCode('')}>
                  Убрать
                </Button>
              }
            >
              Промокод {promoCode}: скидка {discountPercent}%
            </Alert>
          )}

          <Box component="form" onSubmit={handleApplyPromo} sx={{ display: 'flex', gap: 1 }}>
            <TextField
              label="Промокод"
              size="small"
              value={promoInput}
              onChange={(event) => setPromoInput(event.target.value)}
              error={Boolean(promoError)}
              helperText={promoError || 'Например, STUDENT10'}
            />
            <Button type="submit" variant="outlined" sx={{ alignSelf: 'flex-start', height: 40 }}>
              ОК
            </Button>
          </Box>

          <Divider />

          <Typography variant="h6" component="p">
            К оплате: {formatPrice(total)}
          </Typography>

          <Button component={Link} to="/order" variant="contained">
            Оформить заявку
          </Button>
          <Button color="error" onClick={() => setCart([])}>
            Очистить корзину
          </Button>
        </Paper>
      </Box>
    </main>
  );
}

export default CartPage;
