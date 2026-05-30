const Ponuda = require('../models/Ponuda');
const Prijava = require('../models/Prijava');

async function vratiPrijave(req, res, next) {
  try {
    const { student, ponuda, status } = req.query;
    const filter = {};

    if (student) filter.student = student;
    if (ponuda) filter.ponuda = ponuda;
    if (status) filter.status = status;

    const prijave = await Prijava.find(filter)
      .populate('student')
      .populate({ path: 'ponuda', populate: { path: 'kompanija' } })
      .exec();

    res.status(200).json({ podaci: prijave });
  } catch (error) {
    next(error);
  }
}

async function vratiPrijavuPoId(req, res, next) {
  try {
    const prijava = await Prijava.findById(req.params.id)
      .populate('student')
      .populate({ path: 'ponuda', populate: { path: 'kompanija' } })
      .exec();

    if (!prijava) {
      const error = new Error('Prijava nije pronadjena');
      error.status = 404;
      throw error;
    }

    res.status(200).json({ podaci: prijava });
  } catch (error) {
    next(error);
  }
}

async function kreirajPrijavu(req, res, next) {
  try {
    const ponuda = await Ponuda.findById(req.body.ponuda).exec();

    if (!ponuda) {
      const error = new Error('Ponuda za prijavu nije pronadjena');
      error.status = 404;
      throw error;
    }

    if (ponuda.status === 'zatvorena' || ponuda.status === 'arhivirana') {
      const error = new Error('Prijava na ovu ponudu nije dozvoljena');
      error.status = 409;
      throw error;
    }

    const postojecaPrijava = await Prijava.findOne({
      student: req.body.student,
      ponuda: req.body.ponuda,
    }).exec();

    if (postojecaPrijava) {
      const error = new Error('Student je vec prijavljen na ovu ponudu');
      error.status = 409;
      throw error;
    }

    const prijava = await Prijava.create(req.body);
    res.status(201).json({ podaci: prijava });
  } catch (error) {
    next(error);
  }
}

async function promeniStatusPrijave(req, res, next) {
  try {
    const prijava = await Prijava.findById(req.params.id).exec();

    if (!prijava) {
      const error = new Error('Prijava nije pronadjena');
      error.status = 404;
      throw error;
    }

    if (req.body.status) prijava.status = req.body.status;
    if (req.body.napomenaKompanije !== undefined) prijava.napomenaKompanije = req.body.napomenaKompanije;

    await prijava.save();
    res.status(200).json({ podaci: prijava });
  } catch (error) {
    next(error);
  }
}

async function obrisiPrijavu(req, res, next) {
  try {
    const prijava = await Prijava.findById(req.params.id).exec();

    if (!prijava) {
      const error = new Error('Prijava nije pronadjena');
      error.status = 404;
      throw error;
    }

    prijava.status = 'otkazana';
    await prijava.save();

    res.status(200).json({ podaci: prijava });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  vratiPrijave,
  vratiPrijavuPoId,
  kreirajPrijavu,
  promeniStatusPrijave,
  obrisiPrijavu,
};
