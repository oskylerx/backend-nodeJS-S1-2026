
export const validateLogin = (body) => {
  const errors = [];

  if (!body.codigo || String(body.codigo).trim() === '') {
    errors.push('El código de usuario es obligatorio');
  }

  if (!body.contrasena || String(body.contrasena).trim() === '') {
    errors.push('La contraseña es obligatoria');
  }

  return errors;
};

export const validateForgotPassword = (body) => {
  const errors = [];

  if (!body.email || String(body.email).trim() === '') {
    errors.push('El email es obligatorio');
  }

  return errors;
};

export const validateResetPassword = (body) => {
  const errors = [];

  if (!body.email || String(body.email).trim() === '') {
    errors.push('El email es obligatorio');
  }

  if (!body.codigo || String(body.codigo).trim() === '') {
    errors.push('El código de verificación es obligatorio');
  }

  if (!body.nuevaContrasena || String(body.nuevaContrasena).trim() === '') {
    errors.push('La nueva contraseña es obligatoria');
  }

  return errors;
};