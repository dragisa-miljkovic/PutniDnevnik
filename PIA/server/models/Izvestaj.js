const mongoose = require('mongoose');

const izvestajSchema = new mongoose.Schema({
  prijava: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Prijava',
    required: true,
    unique: true,
  },
  ocena: {
    type: Number,
    min: 1,
    max: 5,
    required: true,
  },
  komentar: {
    type: String,
    required: true,
  },
  nauceneTehnologije: [String],
}, { timestamps: true });

izvestajSchema.index({ ocena: 1 });

module.exports = mongoose.model('Izvestaj', izvestajSchema);
