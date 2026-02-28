const Tracker = require("@models/Tracker");
const { catchAsync } = require("@utils/catchAsync");

const createTrackerEntry = catchAsync(async (req, res) => {
    const { device_id, lat, lng, battery } = req.body;

    await Tracker.create({
        device_id,
        location: {
            type: "Point",
            coordinates: [lng, lat],
        },
        battery,
    });

    return res.status(200).json({ status: "ok" });
});

module.exports = { createTrackerEntry };
