const errorHandler = (err, req, res, next) => {
    console.error(`[ErrorHandler] ${err.message}`);

    // Joi validation error
    if (err.isJoi || err.name === "ValidationError") {
        const errors = err.details ? err.details.map(d => d.message) : Object.values(err.errors).map(e => e.message);
        return res.status(400).json({
            status: "error",
            message: "Validation Error",
            errors,
        });
    }

    // Mongoose bad ObjectId
    if (err.name === "CastError") {
        return res.status(400).json({
            status: "error",
            message: `Invalid ${err.path}: ${err.value}`,
        });
    }

    // Default server error
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        status: "error",
        message: err.message || "Internal Server Error",
    });
};

module.exports = { errorHandler };
