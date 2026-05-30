const Kompanija = require('../models/Kompanija');
const Ponuda = require('../models/Ponuda');

async function vratiKompanije(req, res, next) {
  try {
    const { ime, grad, oblastPoslovanja } = req.query;
    const filter = {};

    if (ime) filter.ime = new RegExp(ime, 'i');
    if (grad) filter.grad = new RegExp(grad, 'i');
    if (oblastPoslovanja) filter.oblastPoslovanja = new RegExp(oblastPoslovanja, 'i');

    const kompanije = await Kompanija.find(filter).populate('kontaktirajKorisnika').exec();
    res.status(200).json({ podaci: kompanije });
  } catch (error) {
    next(error);
  }
}

async function vratiKompanijuPoId(req, res, next) {
  try {
    const kompanija = await Kompanija.findById(req.params.id).populate('kontaktirajKorisnika').exec();

    if (!kompanija) {
      const error = new Error('Kompanija nije pronadjena');
      error.status = 404;
      throw error;
    }

    res.status(200).json({ podaci: kompanija });
  } catch (error) {
    next(error);
  }
}

async function kreirajKompaniju(req, res, next) {
  try {
    const kompanija = await Kompanija.create(req.body);
    res.status(201).json({ podaci: kompanija });
  } catch (error) {
    next(error);
  }
}

async function azurirajKompaniju(req, res, next) {
  try {
    const kompanija = await Kompanija.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).exec();

    if (!kompanija) {
      const error = new Error('Kompanija nije pronadjena');
      error.status = 404;
      throw error;
    }

    res.status(200).json({ podaci: kompanija });
  } catch (error) {
    next(error);
  }
}

async function obrisiKompaniju(req, res, next) {
  try {
    const aktivnePonude = await Ponuda.countDocuments({
      kompanija: req.params.id,
      status: { $in: ['nacrt', 'otvorena'] },
    });

    if (aktivnePonude > 0) {
      const error = new Error('Kompanija ne moze biti obrisana dok ima aktivne ponude');
      error.status = 409;
      throw error;
    }

    const kompanija = await Kompanija.findByIdAndDelete(req.params.id).exec();

    if (!kompanija) {
      const error = new Error('Kompanija nije pronadjena');
      error.status = 404;
      throw error;
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  vratiKompanije,
  vratiKompanijuPoId,
  kreirajKompaniju,
  azurirajKompaniju,
  obrisiKompaniju,
};
