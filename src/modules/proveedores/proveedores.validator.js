export const validateCreateProveedor = (body) => {
  const errors = [];

  if (!body.codigo || String(body.codigo).trim() === '') {
    errors.push('El código es obligatorio');
  }

  if (!body.nombre || String(body.nombre).trim() === '') {
    errors.push('El nombre es obligatorio');
  }

  if (!body.descripcion || String(body.descripcion).trim() === '') {
    errors.push('La descripción es obligatoria');
  }

  if (!body.direccion || String(body.direccion).trim() === '') {
    errors.push('La dirección es obligatoria');
  }

  if (!body.telefono || String(body.telefono).trim() === '') {
    errors.push('El teléfono es obligatorio');
  }

  if (!body.email || String(body.email).trim() === '') {
    errors.push('El email es obligatorio');
  }

  return errors;
};

export const validateUpdateProveedor = (body) => {
  const errors = [];

  if (!body.nombre || String(body.nombre).trim() === '') {
    errors.push('El nombre es obligatorio');
  }

  if (!body.descripcion || String(body.descripcion).trim() === '') {
    errors.push('La descripción es obligatoria');
  }

  if (!body.direccion || String(body.direccion).trim() === '') {
    errors.push('La dirección es obligatoria');
  }

  if (!body.telefono || String(body.telefono).trim() === '') {
    errors.push('El teléfono es obligatorio');
  }

  if (!body.email || String(body.email).trim() === '') {
    errors.push('El email es obligatorio');
  }

  return errors;
};