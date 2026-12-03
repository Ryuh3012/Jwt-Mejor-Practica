import Joi from 'joi';

export const signUpSchema = Joi.object({
  userName: Joi.string()
    .trim()
    .min(3)
    .max(30)
    .required()
    .messages({
      'string.empty': 'El nombre de usuario es obligatorio',
      'string.min': 'El nombre de usuario debe tener al menos 3 caracteres'
    }),

  email: Joi.string()
    .trim()
    .lowercase()
    .email({ tlds: { allow: false } }) // Valida formato de email real
    .required()
    .messages({
      'string.email': 'Debe ingresar un email válido',
      'string.empty': 'El email es obligatorio'
    }),

  password: Joi.string()
    .min(8)
    .max(100)
    .required()
    .messages({
      'string.min': 'La contraseña debe tener al menos 8 caracteres',
      'string.empty': 'La contraseña es obligatoria'
    })
});

export const signInSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required(),
  password: Joi.string().required()
});