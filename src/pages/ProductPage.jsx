import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { getCategoryName } from '../utils/categories';

function ProductPage({ onAddToCart }) {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProduct = await getProductById(productId, {
          signal: controller.signal
        });

        setProduct(loadedProduct);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить товар.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [productId, reloadKey]);

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  if (isLoading) {
    return (
      <main className="app-main">
        <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Загрузка товара...</Typography>
        </Box>
      </main>
    );
  }

  if (error) {
    return (
      <main className="app-main">
        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
          <Alert severity="error" sx={{ width: '100%' }}>
            Не удалось загрузить товар: {error}
          </Alert>
          <Button variant="contained" type="button" onClick={handleRetry}>
            Попробовать снова
          </Button>
        </Stack>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="app-main">
        <Paper sx={{ p: 3, display: 'grid', gap: 2, justifyItems: 'start' }}>
          <Typography variant="h5" component="h2">
            Товар не найден
          </Typography>
          <Typography>Проверьте адрес страницы или вернитесь в каталог.</Typography>
          <Button component={Link} to="/catalog" variant="contained">
            Вернуться в каталог
          </Button>
        </Paper>
      </main>
    );
  }

  return (
    <main className="app-main">
      <Stack spacing={2}>
        <Button component={Link} to="/catalog" sx={{ alignSelf: 'flex-start' }}>
          ← Назад в каталог
        </Button>

        <Card
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(240px, 420px) 1fr' }
          }}
        >
          {product.image && (
            <CardMedia
              component="img"
              image={product.image}
              alt={product.title}
              sx={{ height: { xs: 240, md: '100%' }, objectFit: 'cover' }}
            />
          )}

          <CardContent sx={{ display: 'grid', gap: 2, alignContent: 'start' }}>
            <Typography variant="h4" component="h2">
              {product.title}
            </Typography>
            <Typography color="text.secondary">{product.description}</Typography>
            <Typography variant="h5" component="p">
              {product.price.toLocaleString('ru-RU')} руб.
            </Typography>

            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              <Chip label={getCategoryName(product.category)} variant="outlined" />
              <Chip label={`Рейтинг ${product.rating}`} variant="outlined" />
              <Chip
                label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
                color={product.isAvailable ? 'success' : 'default'}
              />
            </Stack>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                variant="contained"
                disabled={!product.isAvailable}
                onClick={() => onAddToCart(product)}
              >
                {product.isAvailable ? 'Добавить в корзину' : 'Нет в наличии'}
              </Button>
              <Button component={Link} to="/order" variant="outlined">
                Оставить заявку
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </main>
  );
}

export default ProductPage;
