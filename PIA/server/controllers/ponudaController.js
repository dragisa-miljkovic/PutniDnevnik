const Kompanija = require('../models/Kompanija');
const Ponuda = require('../models/Ponuda');

async function vratiPonude(req, res, next) {
  try {
    const {
      status,
      tip,
      vestina,
      radNaDaljinu,
      strana = 1,
      limit = 10,
      sortiranje = 'rokZaPrijavu',
    } = req.query;

    const filter = {};

    if (status) filter.status = status;
    if (tip) filter.tip = tip;
    if (vestina) filter.potrebneVestine = vestina;
    if (radNaDaljinu !== undefined) filter.radNaDaljinu = radNaDaljinu === 'true';

    const pageNumber = Math.max(Number(strana), 1);
    const limitNumber = Math.max(Number(limit), 1);
    const skip = (pageNumber - 1) * limitNumber;

    const ponude = await Ponuda.find(filter)
      .populate('kompanija')
      .sort({ [sortiranje]: 1 })
      .skip(skip)
      .limit(limitNumber)
      .exec();

    const ukupno = await Ponuda.countDocuments(filter);

    res.status(200).json({
      podaci: ponude,
      paginacija: {
        strana: pageNumber,
        limit: limitNumber,
        ukupno,
      },
    });
  } catch (error) {
    next(error);
  }
}

async function vratiPonuduPoId(req, res, next) {
  try {
    const ponuda = await Ponuda.findById(req.params.id).populate('kompanija').exec();

    if (!ponuda) {
      const error = new Error('Ponuda nije pronadjena');
      error.status = 404;
      throw error;
    }

    res.status(200).json({ podaci: ponuda });
  } catch (error) {
    next(error);
  }
}

async function kreirajPonudu(req, res, next) {
  try {
    const kompanija = await Kompanija.findById(req.body.kompanija).exec();

    if (!kompanija) {
      const error = new Error('Kompanija za ponudu nije pronadjena');
      error.status = 404;
      throw error;
    }

    if (req.body.status === 'otvorena' && new Date(req.body.rokZaPrijavu) < new Date()) {
      const error = new Error('Ponuda ne moze biti otvorena ako je rok za prijavu u proslosti');
      error.status = 400;
      throw error;
    }

    const ponuda = await Ponuda.create(req.body);
    res.status(201).json({ podaci: ponuda });
  } catch (error) {
    next(error);
  }
}

async function azurirajPonudu(req, res, next) {
  try {
    const trenutnaPonuda = await Ponuda.findById(req.params.id).exec();

    if (!trenutnaPonuda) {
      const error = new Error('Ponuda nije pronadjena');
      error.status = 404;
      throw error;
    }

    const noviStatus = req.body.status || trenutnaPonuda.status;
    const noviRok = req.body.rokZaPrijavu || trenutnaPonuda.rokZaPrijavu;

    if (noviStatus === 'otvorena' && new Date(noviRok) < new Date()) {
      const error = new Error('Ponuda ne moze biti otvorena ako je rok za prijavu u proslosti');
      error.status = 400;
      throw error;
    }

    const ponuda = await Ponuda.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).exec();

    if (!ponuda) {
      const error = new Error('Ponuda nije pronadjena');
      error.status = 404;
      throw error;
    }

    res.status(200).json({ podaci: ponuda });
  } catch (error) {
    next(error);
  }
}

async function obrisiPonudu(req, res, next) {
  try {
    const ponuda = await Ponuda.findById(req.params.id).exec();

    if (!ponuda) {
      const error = new Error('Ponuda nije pronadjena');
      error.status = 404;
      throw error;
    }

    ponuda.status = 'arhivirana';
    await ponuda.save();

    res.status(200).json({ podaci: ponuda });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  vratiPonude,
  vratiPonuduPoId,
  kreirajPonudu,
  azurirajPonudu,
  obrisiPonudu,
};
