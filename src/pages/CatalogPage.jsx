import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Skeleton,
  Stack,
  Typography
} from '@mui/material';
import { getProducts } from '../api/productsApi';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { getPreparedProducts } from '../utils/productUtils';

const SKELETON_COUNT = 6;

function CatalogPage({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProducts = await getProducts({
          signal: controller.signal
        });

        setProducts(loadedProducts);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить товары.');
      } finally {
        // после abort уже идёт новый запрос, его загрузку не сбрасываем
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  if (isLoading) {
    return (
      <main className="app-main">
        {/* пока товары грузятся, показываем серые заготовки карточек */}
        <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
          Каталог товаров
        </Typography>
        <Box
          aria-busy="true"
          aria-label="Загрузка товаров"
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: 3
          }}
        >
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <Box key={index}>
              <Skeleton variant="rectangular" height={180} />
              <Skeleton sx={{ mt: 1 }} />
              <Skeleton width="60%" />
            </Box>
          ))}
        </Box>
      </main>
    );
  }

  if (error) {
    return (
      <main className="app-main">
        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
          <Alert severity="error" sx={{ width: '100%' }}>
            Не удалось загрузить каталог: {error}
          </Alert>
          <Button variant="contained" type="button" onClick={handleRetry}>
            Попробовать снова
          </Button>
        </Stack>
      </main>
    );
  }

  // Список считается из состояния, отдельно его не храним.
  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  return (
    <main className="app-main">
      <Box component="section">
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" component="h2" gutterBottom>
            Каталог товаров
          </Typography>
          <Typography color="text.secondary">
            Найдено товаров: <strong>{visibleProducts.length}</strong>
          </Typography>
        </Box>

        <CatalogControls
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          sortType={sortType}
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onSortChange={setSortType}
        />

        <ProductList
          products={visibleProducts}
          onAddToCart={onAddToCart}
        />
      </Box>
    </main>
  );
}

export default CatalogPage;
