/**
 * Sends a standardised success JSON response.
 * @param {object} res  - Express response object
 * @param {*}      data - Payload to return
 * @param {number} statusCode - HTTP status (default 200)
 */
const successResponse = (res, data, statusCode = 200) => {
    return res.status(statusCode).json({
        status: "ok",
        data,
    });
};

/**
 * Sends a standardised error JSON response.
 * @param {object} res        - Express response object
 * @param {string} message    - Error message
 * @param {number} statusCode - HTTP status (default 500)
 * @param {Array}  errors     - Optional array of validation errors
 */
const errorResponse = (res, message = "Something went wrong", statusCode = 500, errors = null) => {
    const body = { status: "error", message };
    if (errors) body.errors = errors;
    return res.status(statusCode).json(body);
};

module.exports = { successResponse, errorResponse };
