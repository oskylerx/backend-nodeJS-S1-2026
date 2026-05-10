export const validateCreateUsuario = (body) => {
  const errors = [];

  if (!body.codigo || String(body.codigo).trim() === '') {
    errors.push('El código es obligatorio');
  }

  if (!body.contrasena || String(body.contrasena).trim() === '') {
    errors.push('La contraseña es obligatoria');
  }

  if (!body.nombre || String(body.nombre).trim() === '') {
    errors.push('El nombre es obligatorio');
  }

  if (!body.ci || String(body.ci).trim() === '') {
    errors.push('El CI es obligatorio');
  }

  if (!body.rol || String(body.rol).trim() === '') {
    errors.push('El rol es obligatorio');
  }

  if (!body.email || String(body.email).trim() === '') {
    errors.push('El email es obligatorio');
  }

  return errors;
};

export const validateUpdateUsuario = (body) => {
  const errors = [];

  if (!body.nombre || String(body.nombre).trim() === '') {
    errors.push('El nombre es obligatorio');
  }

  if (!body.ci || String(body.ci).trim() === '') {
    errors.push('El CI es obligatorio');
  }

  if (!body.rol || String(body.rol).trim() === '') {
    errors.push('El rol es obligatorio');
  }

  if (!body.email || String(body.email).trim() === '') {
    errors.push('El email es obligatorio');
  }

  return errors;
};