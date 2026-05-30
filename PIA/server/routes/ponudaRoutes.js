const express = require('express');
const ponudaController = require('../controllers/ponudaController');

const router = express.Router();

router.get('/', ponudaController.vratiPonude);
router.get('/:id', ponudaController.vratiPonuduPoId);
router.post('/', ponudaController.kreirajPonudu);
router.put('/:id', ponudaController.azurirajPonudu);
router.delete('/:id', ponudaController.obrisiPonudu);

module.exports = router;
