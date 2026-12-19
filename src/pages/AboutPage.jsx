import {
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';

const STATS = [
  { value: '5 лет', label: 'на рынке техники и электроники' },
  { value: '15 000+', label: 'довольных покупателей по всей России' },
  { value: '24 мес.', label: 'официальная гарантия на весь ассортимент' },
  { value: '98%', label: 'заказов доставляется точно в срок' }
];

const HISTORY_TIMELINE = [
  {
    year: '2021',
    title: 'Основание компании «ДомТех»',
    description:
      'Открытие первого небольшого шоурума бытовой техники в Москве и запуск онлайн-витрины с базовым ассортиментом кухонных приборов.'
  },
  {
    year: '2023',
    title: 'Расширение категорий и свой сервисный центр',
    description:
      'Добавили разделы «Умный дом» и «Персональная электроника», запустили собственную службу курьерской доставки и отдел технической поддержки.'
  },
  {
    year: '2025',
    title: 'Обновление цифровой платформы',
    description:
      'Переход на современную SPA-архитектуру, внедрение системы быстрого подбора устройств и программы лояльности для постоянных клиентов.'
  },
  {
    year: '2026',
    title: 'Федеральная сеть пунктов выдачи',
    description:
      'Открытие флагманского шоурума на ул. Профсоюзной и запуск программы партнерства с ведущими производителями умной техники.'
  }
];

const VACANCIES = [
  {
    id: 'frontend-dev',
    title: 'Frontend-разработчик (React)',
    department: 'IT-отдел',
    schedule: 'Гибрид / Удалённо',
    salary: 'от 140 000 руб.',
    description:
      'Развитие клиентской части интернет-магазина «ДомТех», оптимизация интерфейса каталога, работа с REST API и компонентной библиотекой Material UI.'
  },
  {
    id: 'product-consultant',
    title: 'Специалист по подбору умной техники',
    department: 'Продажи и сервис',
    schedule: 'Полный день (шоурум, м. Профсоюзная)',
    salary: 'от 85 000 руб.',
    description:
      'Консультация клиентов в шоуруме и онлайн, демонстрация работы кофемашин, роботов-пылесосов и систем умного дома.'
  },
  {
    id: 'content-manager',
    title: 'Контент-менеджер каталога',
    department: 'Маркетинг',
    schedule: 'Удалённо',
    salary: 'от 70 000 руб.',
    description:
      'Наполнение карточек товаров, проверка технических характеристик, подготовка обзоров и акционных подборок.'
  }
];

function AboutPage() {
  return (
    <main className="app-main">
      <Stack spacing={5}>
        {/* 1. О компании */}
        <Paper
          component="section"
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            color: '#ffffff',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #2563eb 100%)',
            border: 'none'
          }}
        >
          <Box sx={{ maxWidth: 720, display: 'grid', gap: 2 }}>
            <Chip
              label="О компании"
              sx={{
                width: 'fit-content',
                bgcolor: 'rgba(255, 255, 255, 0.16)',
                color: '#ffffff',
                fontWeight: 600
              }}
            />
            <Typography variant="h3" component="h2" sx={{ fontSize: { xs: 26, md: 38 } }}>
              «ДомТех» — делаем технологии простыми и доступными
            </Typography>
            <Typography sx={{ opacity: 0.9, fontSize: { xs: 15, md: 17 } }}>
              Мы создали «ДомТех», чтобы покупка техники не превращалась в сложное изучение десятков характеристик. Наша команда лично тестирует устройства для кухни, уборки и отдыха, оставляя в каталоге только надёжные модели с честной гарантией.
            </Typography>
          </Box>
        </Paper>

        {/* 2. Ключевые показатели */}
        <Box
          component="section"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' },
            gap: 2
          }}
        >
          {STATS.map((stat) => (
            <Paper
              key={stat.label}
              elevation={0}
              sx={{ p: 3, textAlign: 'center', display: 'grid', gap: 0.5 }}
            >
              <Typography variant="h4" component="p" color="primary.main" fontWeight={800}>
                {stat.value}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {stat.label}
              </Typography>
            </Paper>
          ))}
        </Box>

        {/* 3. История развития */}
        <Box component="section" aria-labelledby="history-title">
          <Typography id="history-title" variant="h5" component="h2" gutterBottom>
            История развития
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 2.5 }}>
            Путь от небольшого шоурума в Москве до современного онлайн-магазина техники.
          </Typography>

          <Stack spacing={2}>
            {HISTORY_TIMELINE.map((item) => (
              <Paper
                key={item.year}
                elevation={0}
                sx={{
                  p: 3,
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '100px 1fr' },
                  gap: 2,
                  alignItems: 'start'
                }}
              >
                <Chip
                  label={item.year}
                  color="primary"
                  sx={{ fontWeight: 700, fontSize: 15, width: 'fit-content' }}
                />
                <Box sx={{ display: 'grid', gap: 0.5 }}>
                  <Typography variant="h6" component="h3">
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.description}
                  </Typography>
                </Box>
              </Paper>
            ))}
          </Stack>
        </Box>

        {/* 4. Вакансии в компании */}
        <Box component="section" aria-labelledby="vacancies-title">
          <Box sx={{ mb: 2.5 }}>
            <Typography id="vacancies-title" variant="h5" component="h2" gutterBottom>
              Вакансии в «ДомТех»
            </Typography>
            <Typography color="text.secondary">
              Ищем увлечённых специалистов в нашу команду. Выберите подходящую позицию и отправьте отклик через форму обратной связи.
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: 2.5
            }}
          >
            {VACANCIES.map((vacancy) => (
              <Paper
                key={vacancy.id}
                elevation={0}
                sx={{
                  p: 3,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.5
                }}
              >
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  <Chip label={vacancy.department} size="small" variant="outlined" />
                  <Chip label={vacancy.salary} size="small" color="success" />
                </Stack>

                <Typography variant="h6" component="h3">
                  {vacancy.title}
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  Формат работы: {vacancy.schedule}
                </Typography>

                <Divider />

                <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
                  {vacancy.description}
                </Typography>

                <Button
                  component={Link}
                  to="/order"
                  variant="outlined"
                  sx={{ mt: 1, width: 'fit-content' }}
                >
                  Откликнуться на вакансию
                </Button>
              </Paper>
            ))}
          </Box>
        </Box>
      </Stack>
    </main>
  );
}

export default AboutPage;