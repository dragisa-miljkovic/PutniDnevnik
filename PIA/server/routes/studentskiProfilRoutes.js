const express = require('express');
const studentskiProfilController = require('../controllers/studentskiProfilController');

const router = express.Router();

router.get('/', studentskiProfilController.vratiStudentskeProfile);
router.get('/:id', studentskiProfilController.vratiStudentskiProfilPoId);
router.post('/', studentskiProfilController.kreirajStudentskiProfil);
router.put('/:id', studentskiProfilController.azurirajStudentskiProfil);
router.delete('/:id', studentskiProfilController.obrisiStudentskiProfil);

module.exports = router;
