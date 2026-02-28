const mongoose = require("mongoose");

const trackerSchema = new mongoose.Schema(
{
    device_id: {
        type: String,
        required: true,
        trim: true,
    },

        type: {
            type: String,
            enum: ["Point"],
            default: "Point",
        },
        coordinates: {
            type: [Number], // no custom validation here now
            required: true,
        },
    

    battery: {
        type: Number,
        min: 0,
        max: 100,
    },

    timestamp: {
        type: Date,
        default: Date.now,
    },
},
{
    timestamps: true,
}
);

trackerSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Tracker", trackerSchema);