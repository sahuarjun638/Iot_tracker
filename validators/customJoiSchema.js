const BaseJoi = require("joi");

const commonMessages = {
    "any.required": "{#label} is required",
    "string.empty": "{#label} cannot be empty",
    "string.base": "{#label} must be a string",
    "number.base": "{#label} must be a number",
    "any.invalid": "{#label} is invalid",
};

const Joi = BaseJoi.defaults((schema) =>
    schema
        .options({
            abortEarly: false,      // Return all errors
            allowUnknown: false,    // Reject unknown fields
            stripUnknown: true,     // Remove unknown fields
            convert: true,          // Auto type conversion
        })
        .messages(commonMessages)
);

module.exports = Joi;