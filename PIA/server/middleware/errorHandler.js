function errorHandler(error, req, res, next) {
  let statusCode = error.status || 500;

  if (error.name === 'CastError') {
    statusCode = 400;
  }

  if (error.name === 'ValidationError') {
    statusCode = 400;
  }

  if (error.code === 11000) {
    statusCode = 409;
  }

  const responseError = {
    message: error.message,
    status: statusCode,
  };

  if (process.env.NODE_ENV !== 'production') {
    responseError.stack = error.stack;
  }

  res.status(statusCode).json({ error: responseError });
}

module.exports = errorHandler;
