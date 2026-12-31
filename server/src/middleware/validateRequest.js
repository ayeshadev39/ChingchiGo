export const validateRequest = (validator) => {
  return (req, res, next) => {
    validator(req, res, next);
  };
};