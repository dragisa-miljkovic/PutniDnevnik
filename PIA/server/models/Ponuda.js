const mongoose = require('mongoose');

const ponudaSchema = new mongoose.Schema({
  naslov: {
    type: String,
    required: true,
    trim: true,
  },
  opis: {
    type: String,
    required: true,
  },
  tip: {
    type: String,
    enum: ['praksa', 'projekat', 'posao'],
    required: true,
  },
  kompanija: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Kompanija',
    required: true,
  },
  potrebneVestine: [String],
  lokacija: String,
  radNaDaljinu: {
    type: Boolean,
    default: false,
  },
  rokZaPrijavu: {
    type: Date,
    required: true,
  },
  brojMesta: {
    type: Number,
    min: 1,
    default: 1,
  },
  status: {
    type: String,
    enum: ['nacrt', 'otvorena', 'zatvorena', 'arhivirana'],
    default: 'nacrt',
  },
}, { timestamps: true });

ponudaSchema.index({ status: 1, tip: 1 });
ponudaSchema.index({ potrebneVestine: 1 });
ponudaSchema.index({ rokZaPrijavu: 1 });

module.exports = mongoose.model('Ponuda', ponudaSchema);
