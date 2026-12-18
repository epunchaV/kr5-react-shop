import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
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
import { useState } from 'react';
import { Link } from 'react-router-dom';

function CartPage({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) {
  const [promoInput, setPromoInput] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const totalAmount = subtotal - discountAmount;

  function handleApplyPromo(event) {
    event.preventDefault();
    const normalized = promoInput.trim().toUpperCase();
    if (normalized === 'REACT10') {
      setDiscountPercent(10);
      setPromoMessage('Промокод REACT10 применён: скидка 10%.');
    } else {
      setDiscountPercent(0);
      setPromoMessage('Неверный промокод. Попробуйте REACT10.');
    }
  }

  if (cartItems.length === 0) {
    return (
      <main className="app-main">
        <Paper elevation={2} sx={{ p: 4, display: 'grid', gap: 2 }}>
          <Typography variant="h4" component="h2">
            Корзина пуста
          </Typography>
          <Typography color="text.secondary">
            Добавьте товары из каталога, чтобы рассчитать итоговую стоимость заказа.
          </Typography>
          <Button
            component={Link}
            to="/catalog"
            variant="contained"
            sx={{ width: 'fit-content' }}
          >
            Перейти в каталог
          </Button>
        </Paper>
      </main>
    );
  }

  return (
    <main className="app-main">
      <Stack spacing={3}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2
          }}
        >
          <Typography variant="h4" component="h2">
            Корзина
          </Typography>
          <Button variant="outlined" color="error" onClick={onClearCart}>
            Очистить корзину
          </Button>
        </Box>

        <Stack spacing={2}>
          {cartItems.map((item) => (
            <Paper
              key={item.id}
              elevation={1}
              sx={{
                p: 2,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 2
              }}
            >
              <Box sx={{ minWidth: 200, flexGrow: 1 }}>
                <Typography
                  variant="h6"
                  component={Link}
                  to={`/catalog/${item.id}`}
                  sx={{ textDecoration: 'none', color: 'inherit' }}
                >
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Цена за единицу: {item.price.toLocaleString('ru-RU')} руб.
                </Typography>
              </Box>

              <Stack direction="row" alignItems="center" spacing={1}>
                <IconButton
                  aria-label="Уменьшить количество"
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                >
                  <RemoveIcon />
                </IconButton>
                <Typography sx={{ minWidth: 24, textAlign: 'center' }}>
                  {item.quantity}
                </Typography>
                <IconButton
                  aria-label="Увеличить количество"
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                >
                  <AddIcon />
                </IconButton>
              </Stack>

              <Typography variant="subtitle1" fontWeight={700}>
                {(item.price * item.quantity).toLocaleString('ru-RU')} руб.
              </Typography>

              <IconButton
                color="error"
                aria-label="Удалить товар"
                onClick={() => onRemoveItem(item.id)}
              >
                <DeleteOutlineIcon />
              </IconButton>
            </Paper>
          ))}
        </Stack>

        <Paper elevation={2} sx={{ p: 3, display: 'grid', gap: 2 }}>
          <Box
            component="form"
            onSubmit={handleApplyPromo}
            sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}
          >
            <TextField
              label="Промокод (например, REACT10)"
              size="small"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
            />
            <Button type="submit" variant="outlined">
              Применить
            </Button>
          </Box>

          {promoMessage && (
            <Alert severity={discountPercent > 0 ? 'success' : 'warning'}>
              {promoMessage}
            </Alert>
          )}

          <Divider />

          <Typography>
            Сумма без скидки: <strong>{subtotal.toLocaleString('ru-RU')} руб.</strong>
          </Typography>
          {discountPercent > 0 && (
            <Typography color="success.main">
              Скидка ({discountPercent}%): <strong>-{discountAmount.toLocaleString('ru-RU')} руб.</strong>
            </Typography>
          )}
          <Typography variant="h5">
            Итого к оплате: {totalAmount.toLocaleString('ru-RU')} руб.
          </Typography>

          <Button
            component={Link}
            to="/order"
            variant="contained"
            sx={{ width: 'fit-content' }}
          >
            Перейти к оформлению заявки
          </Button>
        </Paper>
      </Stack>
    </main>
  );
}

export default CartPage;