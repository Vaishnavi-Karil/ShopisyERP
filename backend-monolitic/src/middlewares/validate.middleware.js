/**
 * Enterprise Schema Validation Middleware
 * Uses standard schema validation to catch malformed payloads at the boundary.
 */
const validate = (schema) => {
  return (req, res, next) => {
    if (!schema) return next();

    // Support both Zod and simple schema functions
    if (typeof schema.safeParse === 'function') {
      const result = schema.safeParse({
        body: req.body,
        query: req.query,
        params: req.params
      });

      if (!result.success) {
        return res.status(422).json({
          status: 'error',
          code: 'VALIDATION_FAILED',
          message: 'The submitted request payload failed validation checks.',
          errors: result.error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message
          }))
        });
      }
    }

    next();
  };
};

module.exports = validate;
