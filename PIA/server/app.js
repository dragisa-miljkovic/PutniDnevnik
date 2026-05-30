require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

const korisnikRoutes = require('./routes/korisnikRoutes');
const studentskiProfilRoutes = require('./routes/studentskiProfilRoutes');
const kompanijaRoutes = require('./routes/kompanijaRoutes');
const ponudaRoutes = require('./routes/ponudaRoutes');
const prijavaRoutes = require('./routes/prijavaRoutes');
const izvestajRoutes = require('./routes/izvestajRoutes');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(logger);

app.use('/uploads', express.static(path.join(__dirname, 'resources/uploads')));

app.use('/api/korisnici', korisnikRoutes);
app.use('/api/studentski-profili', studentskiProfilRoutes);
app.use('/api/kompanije', kompanijaRoutes);
app.use('/api/ponude', ponudaRoutes);
app.use('/api/prijave', prijavaRoutes);
app.use('/api/izvestaji', izvestajRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
