class ExpressError extends Error {
  constructor(message, statusCode) {
    super();
    this.statusCode = statusCode;
    this.message = message; // This is an operational error
  }
}
module.exports = ExpressError;
// This is an operational error
// We can use this class to create custom error messages in our application
