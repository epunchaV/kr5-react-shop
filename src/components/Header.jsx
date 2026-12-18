import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Toolbar,
  Typography
} from '@mui/material';
import { NavLink } from 'react-router-dom';

function Header({ cartCount = 0 }) {
  const getButtonVariant = ({ isActive }) => (isActive ? 'contained' : 'text');

  return (
    <AppBar position="static">
      <Toolbar
        sx={{
          width: 'min(100% - 32px, 1100px)',
          marginInline: 'auto',
          px: '0 !important',
          py: 1,
          display: 'flex',
          gap: 1.5,
          flexWrap: 'wrap'
        }}
      >
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="h1">
            React Shop
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            Учебный интернет-магазин на React
          </Typography>
        </Box>

        <Button
          component={NavLink}
          to="/"
          end
          color="inherit"
          variant={getButtonVariant}
        >
          Главная
        </Button>
        <Button
          component={NavLink}
          to="/catalog"
          color="inherit"
          variant={getButtonVariant}
        >
          Каталог
        </Button>
        <Button
          component={NavLink}
          to="/order"
          color="inherit"
          variant={getButtonVariant}
        >
          Заявка
        </Button>
        <Button
          component={NavLink}
          to="/cart"
          color="inherit"
          variant={getButtonVariant}
          startIcon={
            <Badge badgeContent={cartCount} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          }
        >
          Корзина
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;