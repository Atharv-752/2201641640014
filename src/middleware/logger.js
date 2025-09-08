export function requestLogger(req, res, next) {
  const startedAt = Date.now();
  const method = req.method;
  const path = req.originalUrl || req.url;
  console.log(`[REQ] ${method} ${path}`);

  res.on("finish", () => {
    const ms = Date.now() - startedAt;
    console.log(`[RES] ${method} ${path} -> ${res.statusCode} (${ms}ms)`);
  });

  next();
}
