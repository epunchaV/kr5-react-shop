import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Snackbar,
  Stack,
  Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import ProductCard from '../components/ProductCard';

const CATEGORIES = [
  {
    id: 'kitchen',
    title: 'Техника для кухни',
    subtitle: 'Кофемашины, чайники, блендеры и тостеры',
    emoji: '☕',
    accent: '#eff6ff'
  },
  {
    id: 'home',
    title: 'Умный дом и уют',
    subtitle: 'Роботы-пылесосы, увлажнители и освещение',
    emoji: '🏠',
    accent: '#f5f3ff'
  },
  {
    id: 'electronics',
    title: 'Электроника и аудио',
    subtitle: 'Наушники с шумоподавлением, колонки и часы',
    emoji: '🎧',
    accent: '#ecfdf5'
  }
];

const FEATURES = [
  {
    emoji: '🚚',
    title: 'Быстрая доставка',
    text: 'Доставка курьером по городу в день заказа или самовывоз из пунктов выдачи.'
  },
  {
    emoji: '🛡️',
    title: 'Гарантия 2 года',
    text: 'Официальная гарантия производителя и сервисная поддержка на всю технику.'
  },
  {
    emoji: '💬',
    title: 'Помощь с выбором',
    text: 'Оставьте заявку на консультацию — подберём модель под ваш бюджет и задачи.'
  }
];

function HomePage({ onAddToCart }) {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notification, setNotification] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadFeatured() {
      try {
        const allProducts = await getProducts({ signal: controller.signal });
        const topRated = [...allProducts]
          .filter((item) => item.isAvailable)
          .sort((a, b) => b.rating - a.rating)
          .slice(0, 3);
        setFeaturedProducts(topRated);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setFeaturedProducts([]);
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadFeatured();
    return () => controller.abort();
  }, []);

  function handleQuickAdd(product) {
    if (onAddToCart) {
      onAddToCart(product);
      setNotification(`Товар «${product.title}» добавлен в корзину`);
    }
  }

  return (
    <main className="app-main">
      <Stack spacing={5}>
        {/* 1. Hero-баннер */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            color: '#ffffff',
            background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #7c3aed 100%)',
            border: 'none',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <Box sx={{ maxWidth: 640, display: 'grid', gap: 2.5 }}>
            <Chip
              label="Скидка 10% по промокоду DOMTECH10"
              sx={{
                width: 'fit-content',
                bgcolor: 'rgba(255, 255, 255, 0.18)',
                color: '#ffffff',
                fontWeight: 600
              }}
            />
            <Typography variant="h3" component="h2" sx={{ fontSize: { xs: 28, md: 40 } }}>
              Современная техника для комфортного дома
            </Typography>
            <Typography sx={{ opacity: 0.9, fontSize: { xs: 15, md: 17 } }}>
              Подбирайте проверенные гаджеты для кухни, уборки и работы.
              Удобный поиск в каталоге, быстрый расчёт стоимости в корзине и консультация специалиста.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 1 }}>
              <Button
                component={Link}
                to="/catalog"
                variant="contained"
                size="large"
                sx={{
                  bgcolor: '#ffffff',
                  color: '#1e3a8a',
                  '&:hover': { bgcolor: '#f8fafc' }
                }}
              >
                Открыть каталог
              </Button>
              <Button
                component={Link}
                to="/order"
                variant="outlined"
                size="large"
                sx={{
                  color: '#ffffff',
                  borderColor: 'rgba(255, 255, 255, 0.6)',
                  '&:hover': {
                    borderColor: '#ffffff',
                    bgcolor: 'rgba(255, 255, 255, 0.1)'
                  }
                }}
              >
                Заказать консультацию
              </Button>
            </Stack>
          </Box>
        </Paper>

        {/* 2. Популярные категории */}
        <Box component="section">
          <Typography variant="h5" component="h2" gutterBottom>
            Категории товаров
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: 2.5
            }}
          >
            {CATEGORIES.map((category) => (
              <Paper
                key={category.id}
                component={Link}
                to={`/catalog?category=${category.id}`}
                elevation={0}
                sx={{
                  p: 3,
                  textDecoration: 'none',
                  color: 'inherit',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.5,
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 10px 24px rgba(15, 23, 42, 0.08)'
                  }
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 3,
                    bgcolor: category.accent,
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 24
                  }}
                >
                  {category.emoji}
                </Box>
                <Typography variant="h6" component="h3">
                  {category.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {category.subtitle}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Box>

        {/* 3. Хиты продаж (подгружаются из products.json) */}
        <Box component="section">
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 1,
              mb: 2
            }}
          >
            <Typography variant="h5" component="h2">
              Популярные товары
            </Typography>
            <Button component={Link} to="/catalog" variant="text">
              Смотреть все товары →
            </Button>
          </Box>

          {isLoading ? (
            <Box sx={{ display: 'grid', placeItems: 'center', py: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                gap: 3
              }}
            >
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleQuickAdd}
                />
              ))}
            </Box>
          )}
        </Box>

        {/* 4. Преимущества магазина */}
        <Box component="section">
          <Typography variant="h5" component="h2" gutterBottom>
            Почему выбирают React Shop
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: 2.5
            }}
          >
            {FEATURES.map((item) => (
              <Paper
                key={item.title}
                elevation={0}
                sx={{ p: 3, display: 'grid', gap: 1, alignContent: 'start' }}
              >
                <Typography sx={{ fontSize: 28 }}>{item.emoji}</Typography>
                <Typography variant="h6" component="h3">
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.text}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Box>
      </Stack>

      <Snackbar
        open={Boolean(notification)}
        autoHideDuration={2500}
        onClose={() => setNotification('')}
      >
        <Alert
          onClose={() => setNotification('')}
          severity="success"
          sx={{ width: '100%' }}
        >
          {notification}
        </Alert>
      </Snackbar>
    </main>
  );
}

export default HomePage;