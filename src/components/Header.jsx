import {
  AppBar,
  Badge,
  Box,
  Button,
  Toolbar,
  Typography
} from '@mui/material';
import { NavLink, useLocation } from 'react-router-dom';

function Header({ cartCount = 0 }) {
  const { pathname } = useLocation();

  const getNavButtonSx = (isActive) => ({
    color: '#ffffff',
    backgroundColor: isActive ? 'rgba(255, 255, 255, 0.18)' : 'transparent',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.25)'
    }
  });

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'linear-gradient(90deg, #0f172a 0%, #1e3a8a 60%, #312e81 100%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.12)'
      }}
    >
      <Toolbar
        sx={{
          width: 'min(100% - 32px, 1140px)',
          marginInline: 'auto',
          px: '0 !important',
          py: 1.2,
          display: 'flex',
          gap: 1.5,
          flexWrap: 'wrap'
        }}
      >
        <Box
          component={NavLink}
          to="/"
          sx={{
            flexGrow: 1,
            textDecoration: 'none',
            color: 'inherit',
            display: 'flex',
            alignItems: 'center',
            gap: 1.5
          }}
        >
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: 2.5,
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              display: 'grid',
              placeItems: 'center',
              fontWeight: 800,
              fontSize: 18
            }}
          >
            R
          </Box>
          <Box>
            <Typography variant="h6" component="h1" sx={{ lineHeight: 1.2 }}>
              React Shop
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.8, display: 'block' }}>
              Техника для дома и жизни
            </Typography>
          </Box>
        </Box>

        <Button
          component={NavLink}
          to="/"
          sx={getNavButtonSx(pathname === '/')}
        >
          Главная
        </Button>
        <Button
          component={NavLink}
          to="/catalog"
          sx={getNavButtonSx(pathname.startsWith('/catalog'))}
        >
          Каталог
        </Button>
        <Button
          component={NavLink}
          to="/order"
          sx={getNavButtonSx(pathname === '/order')}
        >
          Заявка
        </Button>
        <Button
          component={NavLink}
          to="/cart"
          sx={getNavButtonSx(pathname === '/cart')}
        >
          <Badge badgeContent={cartCount} color="secondary" sx={{ pr: 1.5 }}>
            Корзина
          </Badge>
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;