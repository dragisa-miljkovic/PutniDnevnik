const mongoose = require('mongoose');

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    console.log('Uspesno povezivanje sa MongoDB bazom');
  } catch (error) {
    console.error('Greska pri povezivanju sa bazom:', error.message);
    process.exit(1);
  }
}

module.exports = connectDB;
