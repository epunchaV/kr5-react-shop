import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField';
import { validateOrderForm } from '../utils/formValidation';

const initialCheckoutData = {
  name: '',
  email: '',
  phone: '',
  comment: '',
  deliveryMethod: 'courier'
};

function CartPage({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) {
  const [promoInput, setPromoInput] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutData, setCheckoutData] = useState(initialCheckoutData);
  const [isCheckoutSubmitted, setIsCheckoutSubmitted] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const totalAmount = subtotal - discountAmount;

  const errors = validateOrderForm(checkoutData);
  const isCheckoutValid = Object.keys(errors).length === 0;

  function handleApplyPromo(event) {
    event.preventDefault();
    const normalized = promoInput.trim().toUpperCase();
    if (normalized === 'DOMTECH10') {
      setDiscountPercent(10);
      setPromoMessage('Промокод DOMTECH10 применён: скидка 10%.');
    } else {
      setDiscountPercent(0);
      setPromoMessage('Неверный промокод.');
    }
  }

  function handleOpenCheckout() {
    setIsCheckoutSubmitted(false);
    setIsCheckoutOpen(true);
  }

  function handleCloseCheckout() {
    setIsCheckoutOpen(false);
  }

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setCheckoutData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function handleConfirmOrder(event) {
    event.preventDefault();
    setIsCheckoutSubmitted(true);

    if (!isCheckoutValid) {
      return;
    }

    const orderSummary = {
      orderNumber: Math.floor(100000 + Math.random() * 900000),
      customerName: checkoutData.name.trim(),
      deliveryMethod:
        checkoutData.deliveryMethod === 'courier'
          ? 'Курьерская доставка'
          : 'Самовывоз из шоурума «ДомТех»',
      itemsCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
      totalAmount
    };

    console.log('Оформлен заказ:', {
      ...orderSummary,
      customer: checkoutData,
      items: cartItems
    });

    setCompletedOrder(orderSummary);
    setIsCheckoutOpen(false);
    setCheckoutData(initialCheckoutData);
    setIsCheckoutSubmitted(false);
    setDiscountPercent(0);
    setPromoInput('');
    setPromoMessage('');
    onClearCart();
  }
  if (completedOrder) {
    return (
      <main className="app-main">
        <Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, display: 'grid', gap: 2.5 }}>
          <Alert severity="success">
            Заказ №{completedOrder.orderNumber} успешно оформлен!
          </Alert>
          <Typography variant="h4" component="h2">
            Спасибо за покупку, {completedOrder.customerName}!
          </Typography>
          <Typography color="text.secondary">
            Мы получили ваш заказ ({completedOrder.itemsCount} шт. на сумму{' '}
            <strong>{completedOrder.totalAmount.toLocaleString('ru-RU')} руб.</strong>).
            Способ получения: <strong>{completedOrder.deliveryMethod}</strong>.
            Менеджер магазина «ДомТех» свяжется с вами в ближайшее время для подтверждения.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', pt: 1 }}>
            <Button
              component={Link}
              to="/catalog"
              variant="contained"
              onClick={() => setCompletedOrder(null)}
            >
              Вернуться в каталог
            </Button>
            <Button
              component={Link}
              to="/"
              variant="outlined"
              onClick={() => setCompletedOrder(null)}
            >
              На главную
            </Button>
          </Box>
        </Paper>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="app-main">
        <Paper elevation={0} sx={{ p: 4, display: 'grid', gap: 2 }}>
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
              elevation={0}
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
                <Button
                  size="small"
                  variant="outlined"
                  aria-label="Уменьшить количество"
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  sx={{ minWidth: 36 }}
                >
                  −
                </Button>
                <Typography sx={{ minWidth: 24, textAlign: 'center' }}>
                  {item.quantity}
                </Typography>
                <Button
                  size="small"
                  variant="outlined"
                  aria-label="Увеличить количество"
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  sx={{ minWidth: 36 }}
                >
                  +
                </Button>
              </Stack>

              <Typography variant="subtitle1" fontWeight={700}>
                {(item.price * item.quantity).toLocaleString('ru-RU')} руб.
              </Typography>

              <Button
                size="small"
                color="error"
                variant="text"
                onClick={() => onRemoveItem(item.id)}
              >
                Удалить
              </Button>
            </Paper>
          ))}
        </Stack>

        <Paper elevation={0} sx={{ p: 3, display: 'grid', gap: 2 }}>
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
              Скидка ({discountPercent}%):{' '}
              <strong>-{discountAmount.toLocaleString('ru-RU')} руб.</strong>
            </Typography>
          )}
          <Typography variant="h5">
            Итого к оплате: {totalAmount.toLocaleString('ru-RU')} руб.
          </Typography>

          <Button
            variant="contained"
            size="large"
            onClick={handleOpenCheckout}
            sx={{ width: 'fit-content' }}
          >
            Оформить заказ
          </Button>
        </Paper>
      </Stack>
      <Dialog
        open={isCheckoutOpen}
        onClose={handleCloseCheckout}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Оформление заказа в «ДомТех»</DialogTitle>

        <Box component="form" onSubmit={handleConfirmOrder} noValidate>
          <DialogContent dividers sx={{ display: 'grid', gap: 1.5 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Товаров в заказе:{' '}
              <strong>{cartItems.reduce((sum, item) => sum + item.quantity, 0)} шт.</strong>{' '}
              на сумму <strong>{totalAmount.toLocaleString('ru-RU')} руб.</strong>
            </Typography>

            <FormField
              label="Ваше имя"
              name="name"
              value={checkoutData.name}
              error={isCheckoutSubmitted ? errors.name : ''}
              onChange={handleFieldChange}
              placeholder="Иван Иванов"
            />

            <FormField
              label="E-mail"
              name="email"
              type="email"
              value={checkoutData.email}
              error={isCheckoutSubmitted ? errors.email : ''}
              onChange={handleFieldChange}
              placeholder="example@mail.ru"
            />

            <FormField
              label="Телефон"
              name="phone"
              type="tel"
              value={checkoutData.phone}
              error={isCheckoutSubmitted ? errors.phone : ''}
              onChange={handleFieldChange}
              placeholder="+7 999 000-00-00"
            />

            <FormControl sx={{ mb: 1 }}>
              <FormLabel>Способ получения</FormLabel>
              <RadioGroup
                name="deliveryMethod"
                value={checkoutData.deliveryMethod}
                onChange={handleFieldChange}
              >
                <FormControlLabel
                  value="courier"
                  control={<Radio />}
                  label="Курьером по Москве"
                />
                <FormControlLabel
                  value="pickup"
                  control={<Radio />}
                  label="Самовывоз (ул. Профсоюзная, 56)"
                />
              </RadioGroup>
            </FormControl>

            <FormField
              label="Адрес доставки и комментарий к заказу"
              name="comment"
              value={checkoutData.comment}
              error={isCheckoutSubmitted ? errors.comment : ''}
              onChange={handleFieldChange}
              placeholder="Укажите улицу, дом, квартиру и пожелания по времени"
              as="textarea"
            />
          </DialogContent>

          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button type="button" variant="outlined" onClick={handleCloseCheckout}>
              Отмена
            </Button>
            <Button type="submit" variant="contained">
              Подтвердить заказ
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </main>
  );
}

export default CartPage;