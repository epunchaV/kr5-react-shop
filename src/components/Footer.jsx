import { Box, Divider, Link as MuiLink, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        bgcolor: '#0f172a',
        color: '#e2e8f0',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)'
      }}
    >
      <Box
        sx={{
          width: 'min(100% - 32px, 1140px)',
          marginInline: 'auto',
          py: 4,
          display: 'grid',
          gap: 3
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1.5fr 1fr 1fr' },
            gap: 3
          }}
        >
          {/* Колонка 1: Бренд */}
          <Box sx={{ display: 'grid', gap: 1, alignContent: 'start' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 800,
                  color: '#ffffff'
                }}
              >
                T
              </Box>
              <Typography variant="h6" component="span" sx={{ color: '#ffffff' }}>
                ДомТех
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#94a3b8', maxWidth: 320 }}>
              Интернет-магазин бытовой техники, устройств для умного дома и персональной электроники.
            </Typography>
          </Box>

          {/* Колонка 2: Навигация */}
          <Stack spacing={1}>
            <Typography variant="subtitle2" sx={{ color: '#ffffff', fontWeight: 700 }}>
              Разделы сайта
            </Typography>
            <MuiLink component={Link} to="/" underline="hover" color="#94a3b8">
              Главная
            </MuiLink>
            <MuiLink component={Link} to="/catalog" underline="hover" color="#94a3b8">
              Каталог товаров
            </MuiLink>
            <MuiLink component={Link} to="/order" underline="hover" color="#94a3b8">
              Юридическая информация
            </MuiLink>
            <MuiLink component={Link} to="/cart" underline="hover" color="#94a3b8">
              Корзина
            </MuiLink>
          </Stack>

          {/* Колонка 3: Контакты */}
          <Stack spacing={1}>
            <Typography variant="subtitle2" sx={{ color: '#ffffff', fontWeight: 700 }}>
              Контакты
            </Typography>
            <Typography variant="body2" sx={{ color: '#94a3b8' }}>
              г. Москва, ул. Профсоюзная, д. 56
            </Typography>
            <Typography variant="body2" sx={{ color: '#94a3b8' }}>
              Ежедневно: 10:00 – 21:00
            </Typography>
            <Typography variant="body2" sx={{ color: '#94a3b8' }}>
              +7 (495) 123-45-67
            </Typography>
            <Typography variant="body2" sx={{ color: '#94a3b8' }}>
              info@domtech-shop.ru
            </Typography>
          </Stack>
        </Box>

        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 1
          }}
        >
          <Typography variant="caption" sx={{ color: '#64748b' }}>
            © 2026 ДомТех — ООО «ДомТех Ритейл» (ИНН 7728491035, ОГРН 1217700482910). Все права защищены.
          </Typography>
          <Typography variant="caption" sx={{ color: '#64748b' }}>
            React + Vite + Material UI
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default Footer;