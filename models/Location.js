const mongoose = require("mongoose");

const LocationSchema = new mongoose.Schema(
  {
    country: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    climate_zone: {
      type: String,
      trim: true,
    },
    elevation_m: {
      type: Number,
      min: 0,
    },
    ambient_temp_C: {
      type: Number,
    },
    relative_humidity: {
      type: Number,
      min: 0,
      max: 100,
    },
  },
  { timestamps: true }
);

// Compound index to ensure unique country + state + city combination
LocationSchema.index({ country: 1, state: 1, city: 1 }, { unique: true });

module.exports = mongoose.model("Location", LocationSchema);
