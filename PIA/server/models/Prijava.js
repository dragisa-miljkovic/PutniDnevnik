const mongoose = require('mongoose');

const prijavaSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Korisnik',
    required: true,
  },
  ponuda: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ponuda',
    required: true,
  },
  motivacionoPismo: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['poslata', 'uziIzbor', 'prihvacena', 'odbijena', 'otkazana'],
    default: 'poslata',
  },
  napomenaKompanije: String,
}, { timestamps: true });

prijavaSchema.index({ student: 1, ponuda: 1 }, { unique: true });
prijavaSchema.index({ ponuda: 1, status: 1 });

module.exports = mongoose.model('Prijava', prijavaSchema);
