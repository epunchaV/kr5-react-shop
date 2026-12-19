import {
  Alert,
  Box,
  Button,
  Divider,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import FormField from '../components/FormField';
import { validateOrderForm } from '../utils/formValidation';

const ORDER_DRAFT_STORAGE_KEY = 'kr5-react-shop-order-draft';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  comment: ''
};

function OrderPage() {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formMessage, setFormMessage] = useState('');
  const [messageSeverity, setMessageSeverity] = useState('info');

  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

  useEffect(() => {
    const savedDraft = localStorage.getItem(ORDER_DRAFT_STORAGE_KEY);
    if (!savedDraft) {
      return;
    }
    try {
      const parsedDraft = JSON.parse(savedDraft);
      setFormData({
        ...initialFormData,
        ...parsedDraft
      });
    } catch {
      localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(ORDER_DRAFT_STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value
    }));
    setFormMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      setMessageSeverity('warning');
      setFormMessage('Проверьте корректность заполнения полей формы.');
      return;
    }

    console.table(formData);
    setMessageSeverity('success');
    setFormMessage('Обращение успешно подготовлено. Данные выведены в консоль.');
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    setFormData(initialFormData);
    setIsSubmitted(false);
  }

  return (
    <main className="app-main">
      <Stack spacing={4}>
        {/* 1. Информация о компании */}
        <Paper
          component="section"
          elevation={0}
          sx={{ p: { xs: 3, md: 4 }, display: 'grid', gap: 2 }}
        >
          <Typography variant="h4" component="h2">
            О магазине ДомТех
          </Typography>
          <Typography color="text.secondary">
            ДомТех — современный интернет-магазин бытовой техники, умных устройств для дома и персональной электроники. Мы отбираем надёжные модели с официальной гарантией производителя и помогаем подобрать технику под конкретные задачи.
          </Typography>
        </Paper>

        {/* 2. Контакты, реквизиты и Яндекс Карта */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1.2fr' },
            gap: 3
          }}
        >
          <Paper
            component="section"
            elevation={0}
            sx={{ p: 3, display: 'grid', gap: 2, alignContent: 'start' }}
          >
            <Typography variant="h5" component="h3">
              Контакты и реквизиты
            </Typography>

            <Box sx={{ display: 'grid', gap: 1 }}>
              <Typography variant="body2">
                <strong>Адрес шоурума и пункта выдачи:</strong>
                <br />
                117393, г. Москва, ул. Профсоюзная, д. 56, БЦ «Черёмушки», 2 этаж
              </Typography>
              <Typography variant="body2">
                <strong>Режим работы:</strong> Ежедневно с 10:00 до 21:00
              </Typography>
              <Typography variant="body2">
                <strong>Телефон:</strong> +7 (495) 123-45-67
              </Typography>
              <Typography variant="body2">
                <strong>E-mail:</strong> info@domtech-shop.ru
              </Typography>
            </Box>

            <Divider />

            <Box sx={{ display: 'grid', gap: 0.75 }}>
              <Typography variant="subtitle2" color="text.secondary">
                Юридическая информация
              </Typography>
              <Typography variant="body2">
                <strong>Полное наименование:</strong> ООО «ДомТех Ритейл»
              </Typography>
              <Typography variant="body2">
                <strong>ИНН:</strong> 7728491035
              </Typography>
              <Typography variant="body2">
                <strong>КПП:</strong> 772801001
              </Typography>
              <Typography variant="body2">
                <strong>ОГРН:</strong> 1217700482910
              </Typography>
              <Typography variant="body2">
                <strong>Юридический адрес:</strong> 117393, г. Москва, ул. Профсоюзная, д. 56, помещ. 14/2
              </Typography>
            </Box>
          </Paper>

          {/* Яндекс Карты */}
          <Paper
            component="section"
            elevation={0}
            sx={{
              overflow: 'hidden',
              minHeight: 360,
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <Box
              component="iframe"
              title="Расположение магазина на Яндекс Картах"
              src="https://yandex.ru/map-widget/v1/?ll=37.558539%2C55.669864&z=15&pt=37.553238,55.669969,pm2rdm"
              sx={{
                width: '100%',
                height: '100%',
                minHeight: 360,
                border: 0,
                display: 'block'
              }}
              loading="lazy"
              allowFullScreen
            />
          </Paper>
        </Box>

        {/* 3. Форма заявки на консультацию (растянута на всю ширину контейнера) */}
        <Paper
          component="section"
          elevation={0}
          sx={{ p: { xs: 3, md: 4 }, display: 'grid', gap: 3 }}
        >
          <Box>
            <Typography variant="h5" component="h3" gutterBottom>
              Напишите нам — заявка на консультацию
            </Typography>
            <Typography color="text.secondary">
              Остались вопросы по товарам, доставке или сотрудничеству? Заполните форму — данные автоматически сохраняются как черновик в браузере.
            </Typography>
          </Box>

          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{ display: 'grid', gap: 1.5 }}
          >
            <FormField
              label="Имя"
              name="name"
              value={formData.name}
              error={isSubmitted ? errors.name : ''}
              onChange={handleFieldChange}
              placeholder="Введите имя"
            />

            <FormField
              label="E-mail"
              name="email"
              type="email"
              value={formData.email}
              error={isSubmitted ? errors.email : ''}
              onChange={handleFieldChange}
              placeholder="example@mail.ru"
            />

            <FormField
              label="Телефон"
              name="phone"
              type="tel"
              value={formData.phone}
              error={isSubmitted ? errors.phone : ''}
              onChange={handleFieldChange}
              placeholder="+7 999 000-00-00"
            />

            <FormField
              label="Комментарий"
              name="comment"
              value={formData.comment}
              error={isSubmitted ? errors.comment : ''}
              onChange={handleFieldChange}
              placeholder="Кратко опишите вопрос или интересующий товар"
              as="textarea"
            />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button variant="contained" type="submit">
                Отправить заявку
              </Button>
              <Button
                variant="outlined"
                type="button"
                onClick={() => {
                  setFormData(initialFormData);
                  setFormMessage('');
                  setIsSubmitted(false);
                  localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
                }}
              >
                Очистить черновик
              </Button>
            </Stack>

            {formMessage && (
              <Alert severity={messageSeverity} sx={{ mt: 1 }}>
                {formMessage}
              </Alert>
            )}
          </Box>
        </Paper>
      </Stack>
    </main>
  );
}

export default OrderPage;