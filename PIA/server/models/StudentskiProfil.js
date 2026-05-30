const mongoose = require('mongoose');

const studentskiProfilSchema = new mongoose.Schema({
  korisnik: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Korisnik',
    required: true,
    unique: true,
  },
  brojIndeksa: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  studijskiProgram: String,
  godinaStudija: {
    type: Number,
    min: 1,
    max: 5,
  },
  prosecnaOcena: {
    type: Number,
    min: 6,
    max: 10,
  },
  vestine: [String],
  githubUrl: String,
  linkedinUrl: String,
  putanjaDoCvFajla: String,
}, { timestamps: true });

studentskiProfilSchema.index({ vestine: 1 });

module.exports = mongoose.model('StudentskiProfil', studentskiProfilSchema);
