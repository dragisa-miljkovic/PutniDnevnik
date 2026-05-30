const mongoose = require('mongoose');

const korisnikSchema = new mongoose.Schema({
  ime: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  hesLozinke: {
    type: String,
    required: true,
  },
  uloga: {
    type: String,
    enum: ['student', 'kompanija', 'administrator'],
    default: 'student',
  },
  status: {
    type: String,
    enum: ['aktivan', 'neaktivan'],
    default: 'aktivan',
  },
}, { timestamps: true });

korisnikSchema.index({ uloga: 1, status: 1 });

module.exports = mongoose.model('Korisnik', korisnikSchema);
