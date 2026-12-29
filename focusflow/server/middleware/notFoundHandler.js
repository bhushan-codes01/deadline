export function notFoundHandler(request, _response, next) {
  const error = new Error(`Route ${request.method} ${request.originalUrl} was not found`);
  error.status = 404;
  error.code = "NOT_FOUND";
  next(error);
}
