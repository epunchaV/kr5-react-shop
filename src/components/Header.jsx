import {
  AppBar,
  Badge,
  Box,
  Button,
  IconButton,
  SvgIcon,
  Toolbar,
  Tooltip,
  Typography
} from '@mui/material';
import { NavLink, useLocation } from 'react-router-dom';

function Header({ cartCount = 0, themeMode = 'light', onToggleTheme }) {
  const { pathname } = useLocation();
  const isDark = themeMode === 'dark';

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
            Д
          </Box>
          <Box>
            <Typography variant="h6" component="h1" sx={{ lineHeight: 1.2 }}>
              ДомТех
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
          to="/about"
          sx={getNavButtonSx(pathname === '/about')}
        >
          О нас
        </Button>
        <Button
          component={NavLink}
          to="/order"
          sx={getNavButtonSx(pathname === '/order')}
        >
          Контакты
        </Button>
        <Tooltip title="Корзина">
          <IconButton
            component={NavLink}
            to="/cart"
            aria-label="Корзина"
            sx={{
              ...getNavButtonSx(pathname === '/cart'),
              borderRadius: 2.5,
              p: 1.2
            }}
          >
            <Badge badgeContent={cartCount} color="secondary">
              <SvgIcon>
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
              </SvgIcon>
            </Badge>
          </IconButton>
        </Tooltip>
        <Tooltip title={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}>
          <IconButton
            onClick={onToggleTheme}
            aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
            sx={{
              color: '#ffffff',
              borderRadius: 2.5,
              p: 1.2,
              transition: 'transform 0.3s ease, background-color 0.25s ease',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.18)',
                transform: 'rotate(20deg)'
              }
            }}
          >
            {isDark ? (
              <SvgIcon>
                <path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 10.5H1v2h3v-2zm9-9.95h-2V3.5h2V.55zm7.45 3.91l-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79zm-3.21 13.7l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM20 10.5v2h3v-2h-3zm-8-5c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm-1 16.95h2V19.5h-2v2.95zm-7.45-3.91l1.41 1.41 1.79-1.8-1.41-1.41-1.79 1.8z" />
              </SvgIcon>
            ) : (
              <SvgIcon>
                <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z" />
              </SvgIcon>
            )}
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}

export default Header;