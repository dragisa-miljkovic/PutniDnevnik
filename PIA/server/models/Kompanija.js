const mongoose = require('mongoose');

const kompanijaSchema = new mongoose.Schema({
  ime: {
    type: String,
    required: true,
    trim: true,
  },
  opis: String,
  oblastPoslovanja: String,
  vebSajt: String,
  grad: String,
  putanjaDoLogotipa: String,
  kontaktirajKorisnika: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Korisnik',
    required: true,
  },
}, { timestamps: true });

kompanijaSchema.index({ ime: 1 });
kompanijaSchema.index({ oblastPoslovanja: 1 });

module.exports = mongoose.model('Kompanija', kompanijaSchema);
