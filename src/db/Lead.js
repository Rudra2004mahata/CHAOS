const mongoose = require("mongoose");

const LeadSchema = new mongoose.Schema({
  name: String,
  age: String,
  location: String,
  jobTitle: String,
  company: String,
  email: String,
  phone: String,
  extractedFrom: String,
});

module.exports = mongoose.model("Lead", LeadSchema);
