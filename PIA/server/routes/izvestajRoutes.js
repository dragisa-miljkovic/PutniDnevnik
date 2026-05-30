const express = require('express');
const izvestajController = require('../controllers/izvestajController');

const router = express.Router();

router.get('/', izvestajController.vratiIzvestaje);
router.get('/:id', izvestajController.vratiIzvestajPoId);
router.post('/', izvestajController.kreirajIzvestaj);
router.put('/:id', izvestajController.azurirajIzvestaj);
router.delete('/:id', izvestajController.obrisiIzvestaj);

module.exports = router;
