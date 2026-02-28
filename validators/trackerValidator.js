const Joi = require("@validators/customJoiSchema");
const ObjectId = require("@validators/objectId");

const trackerSchema = Joi.object({
    device_id: Joi.string()
        .trim()
        .required()
        .label("Device ID")
        .messages({
            "string.empty": "Device ID is required",
            "any.required": "Device ID is required",
        }),

    lat: Joi.number()
        .min(-90)
        .max(90)
        .required()
        .label("Latitude")
        .messages({
            "number.base": "Latitude must be a number",
            "number.min": "Latitude must be between -90 and 90",
            "number.max": "Latitude must be between -90 and 90",
            "any.required": "Latitude is required",
        }),

    lng: Joi.number()
        .min(-180)
        .max(180)
        .required()
        .label("Longitude")
        .messages({
            "number.base": "Longitude must be a number",
            "number.min": "Longitude must be between -180 and 180",
            "number.max": "Longitude must be between -180 and 180",
            "any.required": "Longitude is required",
        }),

    battery: Joi.number()
        .min(0)
        .max(100)
        .optional()
        .label("Battery")
        .messages({
            "number.base": "Battery must be a number",
            "number.min": "Battery must be between 0 and 100",
            "number.max": "Battery must be between 0 and 100",
        }),
});

module.exports = { trackerSchema };