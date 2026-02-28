const Joi = require("@validators/customJoiSchema");
const mongoose = require("mongoose");

const objectId = Joi.string()
  .custom((value, helpers) => {
    if (!mongoose.Types.ObjectId.isValid(value)) {
      return helpers.error("any.invalid");
    }
    return value;
  })
  .label("ObjectId")
  .messages({
    "any.invalid": "{#label} must be a valid MongoDB ObjectId",
  });

module.exports = objectId;