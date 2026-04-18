const { z } = require('zod');
const AppError = require('../errors/AppError');

const validate = (schema) => async (req, res, next) => {
  try {
    await schema.parseAsync({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    return next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      return next(error);
    }
    return next(new AppError('Validation failed', 400));
  }
};

module.exports = validate;
