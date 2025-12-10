// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Patient = require('./models/patientModel');

const app = express();

// Simple logger to see incoming requests
app.use((req, res, next) => {
  console.log('INCOMING:', req.method, req.url);
  next();
});

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const LOCAL_URL = 'mongodb://127.0.0.1:27017/ClinicDB'
const MONGO_URI = process.env.MONGO_URL || LOCAL_URL;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB (ClinicDB)');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err.message);
  });

// Root route
app.get('/', (req, res) => {
  res.send('Clinic API is running...');
});

// GET all patients  ->  GET /api/v1/patient
app.get('/api/v1/patient', async (req, res) => {
  try {
    const patients = await Patient.find();
    res.status(200).json(patients);
  } catch (error) {
    console.error('Error fetching patients:', error);
    res.status(500).json({ message: 'Server error fetching patients' });
  }
});

// GET patient by ID  ->  GET /api/v1/patient/:id
app.get('/api/v1/patient/:id', async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.status(200).json(patient);
  } catch (error) {
    console.error('Error fetching patient:', error);
    res.status(500).json({ message: 'Server error fetching patient' });
  }
});

// POST new patient  ->  POST /api/v1/patient
app.post('/api/v1/patient', async (req, res) => {
  try {
    const { patientName, doctorAssigned, diagnosis } = req.body;
    const patient = new Patient({ patientName, doctorAssigned, diagnosis });
    const savedPatient = await patient.save();
    res.status(201).json(savedPatient);
  } catch (error) {
    console.error('Error creating patient:', error);
    res.status(400).json({ message: error.message });
  }
});

// PUT update patient  ->  PUT /api/v1/patient/:id
app.put('/api/v1/patient/:id', async (req, res) => {
  try {
    const updatedPatient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedPatient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.status(200).json(updatedPatient);
  } catch (error) {
    console.error('Error updating patient:', error);
    res.status(500).json({ message: 'Server error updating patient' });
  }
});

// DELETE patient  ->  DELETE /api/v1/patient/:id
app.delete('/api/v1/patient/:id', async (req, res) => {
  try {
    const deletedPatient = await Patient.findByIdAndDelete(req.params.id);
    if (!deletedPatient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.status(200).json({ message: 'Patient deleted successfully' });
  } catch (error) {
    console.error('Error deleting patient:', error);
    res.status(500).json({ message: 'Server error deleting patient' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
