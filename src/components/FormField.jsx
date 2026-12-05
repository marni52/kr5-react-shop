import { TextField } from '@mui/material';

function FormField({
  label,
  name,
  type = 'text',
  value,
  error,
  onChange,
  placeholder = '',
  as = 'input'
}) {
  return (
    <TextField
      id={`order-${name}`}
      label={label}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      error={Boolean(error)}
      // пробел оставляет место под ошибку, чтобы форма не прыгала
      helperText={error || ' '}
      fullWidth
      multiline={as === 'textarea'}
      rows={as === 'textarea' ? 4 : undefined}
    />
  );
}

export default FormField;
