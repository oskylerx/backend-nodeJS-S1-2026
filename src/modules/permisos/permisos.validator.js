export const validateAssignPermiso = (body) => {
  const errors = [];

  if (!body.id_permiso) {
    errors.push('El id_permiso es obligatorio');
  }

  if (body.id_permiso && Number.isNaN(Number(body.id_permiso))) {
    errors.push('El id_permiso debe ser numérico');
  }

  return errors;
};