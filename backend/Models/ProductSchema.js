const mongoose = require("mongoose");

const PorductSchema = mongoose.Schema({
  name: {
    type: String,
    required: [true, "name must add"],
  },

  price: {
    type: Number,
    required: [true, "price must add"],
  },

  Rating: {
    type: Number,
    default: 4.5,
  },
  featured: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
  company: {
    type: String,
    enum: {
      values: ["marcos", "liddy", "ikea", "caressa"],
      message: "{VALUE} is not supported",
    },
  },
});
module.exports = mongoose.model("product", PorductSchema);
