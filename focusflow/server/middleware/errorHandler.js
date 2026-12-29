export function errorHandler(error, _request, response, _next) {
  const status = error.status || error.statusCode || 500;
  const code = error.code || (status === 500 ? "INTERNAL_SERVER_ERROR" : "REQUEST_ERROR");

  if (status === 500) console.error(error);

  response.status(status).json({
    success: false,
    error: {
      code,
      message: status === 500 ? "An unexpected server error occurred" : error.message,
      ...(error.details ? { details: error.details } : {})
    }
  });
}
