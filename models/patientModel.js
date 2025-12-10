// models/patientModel.js
const mongoose = require('mongoose');

// IMPORTANT: change this to your actual ID + firstname, e.g. "300123456-krishna"
const COLLECTION_NAME = "300386862-avika";

const patientSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true },
    doctorAssigned: { type: String, required: true },
    diagnosis: { type: String }
  },
  {
    collection: COLLECTION_NAME
  }
);

module.exports = mongoose.model('Patient', patientSchema);
