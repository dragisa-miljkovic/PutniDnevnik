const Korisnik = require('../models/Korisnik');

async function vratiKorisnike(req, res, next) {
  try {
    const { uloga, status } = req.query;
    const filter = {};

    if (uloga) filter.uloga = uloga;
    if (status) filter.status = status;

    const korisnici = await Korisnik.find(filter).exec();
    res.status(200).json({ podaci: korisnici });
  } catch (error) {
    next(error);
  }
}

async function vratiKorisnikaPoId(req, res, next) {
  try {
    const korisnik = await Korisnik.findById(req.params.id).exec();

    if (!korisnik) {
      const error = new Error('Korisnik nije pronadjen');
      error.status = 404;
      throw error;
    }

    res.status(200).json({ podaci: korisnik });
  } catch (error) {
    next(error);
  }
}

async function kreirajKorisnika(req, res, next) {
  try {
    const korisnik = await Korisnik.create(req.body);
    res.status(201).json({ podaci: korisnik });
  } catch (error) {
    next(error);
  }
}

async function azurirajKorisnika(req, res, next) {
  try {
    const korisnik = await Korisnik.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).exec();

    if (!korisnik) {
      const error = new Error('Korisnik nije pronadjen');
      error.status = 404;
      throw error;
    }

    res.status(200).json({ podaci: korisnik });
  } catch (error) {
    next(error);
  }
}

async function obrisiKorisnika(req, res, next) {
  try {
    const korisnik = await Korisnik.findById(req.params.id).exec();

    if (!korisnik) {
      const error = new Error('Korisnik nije pronadjen');
      error.status = 404;
      throw error;
    }

    korisnik.status = 'neaktivan';
    await korisnik.save();

    res.status(200).json({ podaci: korisnik });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  vratiKorisnike,
  vratiKorisnikaPoId,
  kreirajKorisnika,
  azurirajKorisnika,
  obrisiKorisnika,
};
