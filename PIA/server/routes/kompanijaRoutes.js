const express = require('express');
const kompanijaController = require('../controllers/kompanijaController');

const router = express.Router();

router.get('/', kompanijaController.vratiKompanije);
router.get('/:id', kompanijaController.vratiKompanijuPoId);
router.post('/', kompanijaController.kreirajKompaniju);
router.put('/:id', kompanijaController.azurirajKompaniju);
router.delete('/:id', kompanijaController.obrisiKompaniju);

module.exports = router;
