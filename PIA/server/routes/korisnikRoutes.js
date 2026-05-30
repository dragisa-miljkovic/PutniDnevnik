const express = require('express');
const korisnikController = require('../controllers/korisnikController');

const router = express.Router();

router.get('/', korisnikController.vratiKorisnike);
router.get('/:id', korisnikController.vratiKorisnikaPoId);
router.post('/', korisnikController.kreirajKorisnika);
router.put('/:id', korisnikController.azurirajKorisnika);
router.delete('/:id', korisnikController.obrisiKorisnika);

module.exports = router;
