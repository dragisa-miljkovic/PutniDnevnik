const StudentskiProfil = require('../models/StudentskiProfil');

async function vratiStudentskeProfile(req, res, next) {
  try {
    const { vestina, godinaStudija } = req.query;
    const filter = {};

    if (vestina) filter.vestine = vestina;
    if (godinaStudija) filter.godinaStudija = Number(godinaStudija);

    const profili = await StudentskiProfil.find(filter).populate('korisnik').exec();
    res.status(200).json({ podaci: profili });
  } catch (error) {
    next(error);
  }
}

async function vratiStudentskiProfilPoId(req, res, next) {
  try {
    const profil = await StudentskiProfil.findById(req.params.id).populate('korisnik').exec();

    if (!profil) {
      const error = new Error('Studentski profil nije pronadjen');
      error.status = 404;
      throw error;
    }

    res.status(200).json({ podaci: profil });
  } catch (error) {
    next(error);
  }
}

async function kreirajStudentskiProfil(req, res, next) {
  try {
    const profil = await StudentskiProfil.create(req.body);
    res.status(201).json({ podaci: profil });
  } catch (error) {
    next(error);
  }
}

async function azurirajStudentskiProfil(req, res, next) {
  try {
    const profil = await StudentskiProfil.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).exec();

    if (!profil) {
      const error = new Error('Studentski profil nije pronadjen');
      error.status = 404;
      throw error;
    }

    res.status(200).json({ podaci: profil });
  } catch (error) {
    next(error);
  }
}

async function obrisiStudentskiProfil(req, res, next) {
  try {
    const profil = await StudentskiProfil.findByIdAndDelete(req.params.id).exec();

    if (!profil) {
      const error = new Error('Studentski profil nije pronadjen');
      error.status = 404;
      throw error;
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  vratiStudentskeProfile,
  vratiStudentskiProfilPoId,
  kreirajStudentskiProfil,
  azurirajStudentskiProfil,
  obrisiStudentskiProfil,
};
