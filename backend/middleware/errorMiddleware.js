export const notFound = (req, res, next) => {
  res.status(404).json({ message: `Not found: ${req.originalUrl}` });
};

export const errorHandler = (err, req, res, next) => {
  let status = err.statusCode || (res.statusCode >= 400 ? res.statusCode : 500);
  let message = err.message || "Server error";

  if (err.code === 11000) {
    status = 409;
    message = "An account with this email already exists";
  }
  if (err.name === "ValidationError") {
    status = 400;
  }
  if (err.name === "CastError") {
    status = 400;
    message = "Invalid resource ID";
  }

  res.status(status).json({ message });
};
