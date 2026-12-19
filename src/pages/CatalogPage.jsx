import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Snackbar,
  Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { getPreparedProducts } from '../utils/productUtils';
import { useSearchParams } from 'react-router-dom';

function CatalogPage({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortType, setSortType] = useState('default');
  const [addedNotification, setAddedNotification] = useState('');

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
        setIsLoading(false);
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

  function handleAddProduct(product) {
    onAddToCart(product);
    setAddedNotification(`Товар «${product.title}» добавлен в корзину`);
  }

  if (isLoading) {
    return (
      <main className="app-main">
        <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Загрузка товаров...</Typography>
        </Box>
      </main>
    );
  }

  if (error) {
    return (
      <main className="app-main">
        <Box sx={{ display: 'grid', gap: 2 }}>
          <Alert severity="error">
            Не удалось загрузить каталог: {error}
          </Alert>
          <Button
            variant="contained"
            type="button"
            onClick={handleRetry}
            sx={{ width: 'fit-content' }}
          >
            Попробовать снова
          </Button>
        </Box>
      </main>
    );
  }

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  return (
    <main className="app-main">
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
        onAddToCart={handleAddProduct}
      />

      <Snackbar
        open={Boolean(addedNotification)}
        autoHideDuration={2500}
        onClose={() => setAddedNotification('')}
      >
        <Alert
          onClose={() => setAddedNotification('')}
          severity="success"
          sx={{ width: '100%' }}
        >
          {addedNotification}
        </Alert>
      </Snackbar>
    </main>
  );
}

export default CatalogPage;