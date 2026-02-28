const express = require("express");
const router = express.Router();

const { createTrackerEntry } = require("@controllers/trackerController");
const { trackerSchema } = require("@validators/trackerValidator");
const { validate } = require("@middleware/validateRequest");

router.post("/", validate(trackerSchema), createTrackerEntry);

module.exports = router;
