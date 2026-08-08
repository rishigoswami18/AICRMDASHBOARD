export class ApiError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
        this.Operational = true; // Mark this error as operational
        Error.captureStackTrace(this, this.constructor);
    }
}