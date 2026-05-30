function notFound(req, res, next) {
  const error = new Error(`Ruta ${req.originalUrl} nije podrzana`);
  error.status = 404;
  next(error);
}

module.exports = notFound;
