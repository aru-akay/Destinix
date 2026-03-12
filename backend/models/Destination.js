const mongoose = require("../db");

const DestinationSchema = new mongoose.Schema({

  name: String,

  description: String,

  image: String,

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Destination", DestinationSchema);