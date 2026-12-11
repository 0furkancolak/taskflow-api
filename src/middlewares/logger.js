// Her isteğin method, endpoint ve zaman damgasını konsola yazar.
export default function logger(req, res, next) {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
}
