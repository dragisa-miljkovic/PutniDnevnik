const express = require('express');
const prijavaController = require('../controllers/prijavaController');

const router = express.Router();

router.get('/', prijavaController.vratiPrijave);
router.get('/:id', prijavaController.vratiPrijavuPoId);
router.post('/', prijavaController.kreirajPrijavu);
router.put('/:id/status', prijavaController.promeniStatusPrijave);
router.delete('/:id', prijavaController.obrisiPrijavu);

module.exports = router;
