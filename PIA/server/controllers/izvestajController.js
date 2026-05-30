const Izvestaj = require('../models/Izvestaj');
const Prijava = require('../models/Prijava');

const populatePrijava = {
  path: 'prijava',
  populate: [
    { path: 'student' },
    { path: 'ponuda', populate: { path: 'kompanija' } },
  ],
};

async function vratiIzvestaje(req, res, next) {
  try {
    const { ocena, tehnologija } = req.query;
    const filter = {};

    if (ocena) filter.ocena = Number(ocena);
    if (tehnologija) filter.nauceneTehnologije = tehnologija;

    const izvestaji = await Izvestaj.find(filter).populate(populatePrijava).exec();
    res.status(200).json({ podaci: izvestaji });
  } catch (error) {
    next(error);
  }
}

async function vratiIzvestajPoId(req, res, next) {
  try {
    const izvestaj = await Izvestaj.findById(req.params.id).populate(populatePrijava).exec();

    if (!izvestaj) {
      const error = new Error('Izvestaj nije pronadjen');
      error.status = 404;
      throw error;
    }

    res.status(200).json({ podaci: izvestaj });
  } catch (error) {
    next(error);
  }
}

async function kreirajIzvestaj(req, res, next) {
  try {
    const prijava = await Prijava.findById(req.body.prijava).exec();

    if (!prijava) {
      const error = new Error('Prijava za izvestaj nije pronadjena');
      error.status = 404;
      throw error;
    }

    if (prijava.status !== 'prihvacena') {
      const error = new Error('Izvestaj se moze kreirati samo za prihvacenu prijavu');
      error.status = 409;
      throw error;
    }

    const postojeciIzvestaj = await Izvestaj.findOne({ prijava: req.body.prijava }).exec();

    if (postojeciIzvestaj) {
      const error = new Error('Izvestaj za ovu prijavu vec postoji');
      error.status = 409;
      throw error;
    }

    const izvestaj = await Izvestaj.create(req.body);
    res.status(201).json({ podaci: izvestaj });
  } catch (error) {
    next(error);
  }
}

async function azurirajIzvestaj(req, res, next) {
  try {
    const izvestaj = await Izvestaj.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).exec();

    if (!izvestaj) {
      const error = new Error('Izvestaj nije pronadjen');
      error.status = 404;
      throw error;
    }

    res.status(200).json({ podaci: izvestaj });
  } catch (error) {
    next(error);
  }
}

async function obrisiIzvestaj(req, res, next) {
  try {
    const izvestaj = await Izvestaj.findByIdAndDelete(req.params.id).exec();

    if (!izvestaj) {
      const error = new Error('Izvestaj nije pronadjen');
      error.status = 404;
      throw error;
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  vratiIzvestaje,
  vratiIzvestajPoId,
  kreirajIzvestaj,
  azurirajIzvestaj,
  obrisiIzvestaj,
};
