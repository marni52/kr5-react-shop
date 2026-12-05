import { useEffect, useState } from 'react';
import { Alert, Box, Button, CircularProgress, Paper, Stack, Typography } from '@mui/material';
import { sendOrder } from '../api/orderApi';
import FormField from '../components/FormField';
import { formatPrice, getCartCount, getCartSubtotal } from '../utils/cartUtils';
import { validateOrderForm } from '../utils/formValidation';

const ORDER_DRAFT_STORAGE_KEY = 'kr5-react-shop-order-draft';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  comment: ''
};

// Черновик читаем один раз при создании состояния.
// Если читать его в useEffect, в StrictMode эффект сохранения успевает
// записать пустую форму раньше, и черновик теряется.
function loadDraft() {
  const savedDraft = localStorage.getItem(ORDER_DRAFT_STORAGE_KEY);

  if (!savedDraft) {
    return initialFormData;
  }

  try {
    return { ...initialFormData, ...JSON.parse(savedDraft) };
  } catch {
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    return initialFormData;
  }
}

function OrderPage({ cart, onOrderSent }) {
  const [formData, setFormData] = useState(loadDraft);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formMessage, setFormMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

  // Сохраняем черновик при каждом изменении формы.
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

  function clearForm() {
    setFormData(initialFormData);
    setIsSubmitted(false);
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      setFormMessage('Проверьте поля формы.');
      return;
    }

    setIsSending(true);
    setFormMessage('');

    // вместе с контактами отправляем состав корзины
    const result = await sendOrder({ ...formData, cart });

    setIsSending(false);
    clearForm();
    onOrderSent();
    setFormMessage(`Заявка №${result.orderId} отправлена. Мы свяжемся с вами.`);
  }

  return (
    <main className="app-main">
      <Paper
        component="section"
        elevation={2}
        sx={{ p: { xs: 2, sm: 3 }, display: 'grid', gap: 3, maxWidth: 720 }}
      >
        <Box>
          <Typography variant="h5" component="h2" gutterBottom>
            Заявка на консультацию
          </Typography>
          <Typography color="text.secondary">
            Заполните форму. Данные сохраняются как черновик в браузере.
          </Typography>
        </Box>

        {cart.length > 0 && (
          <Alert severity="info">
            В заявку попадёт корзина: {getCartCount(cart)} шт. на{' '}
            {formatPrice(getCartSubtotal(cart))}
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{ display: 'grid', gap: 1 }}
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
            placeholder="Кратко опишите задачу"
            as="textarea"
          />

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              variant="contained"
              type="submit"
              disabled={isSending}
              startIcon={isSending ? <CircularProgress size={18} color="inherit" /> : null}
            >
              {isSending ? 'Отправка...' : 'Отправить заявку'}
            </Button>
            <Button
              variant="outlined"
              type="button"
              onClick={() => {
                clearForm();
                setFormMessage('');
              }}
            >
              Очистить черновик
            </Button>
          </Stack>

          {formMessage && (
            // после успешной отправки clearForm сбрасывает isSubmitted
            <Alert severity={isSubmitted ? 'warning' : 'success'} sx={{ mt: 2 }}>
              {formMessage}
            </Alert>
          )}
        </Box>
      </Paper>
    </main>
  );
}

export default OrderPage;
