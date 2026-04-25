const express = require('express');
const router = express.Router();
const {
  ajouterProjet,
  obtenirProjets,
  obtenirProjet,
  modifierProjet,
  supprimerProjet
} = require('../controllers/projectController');

router.post('/', ajouterProjet);
router.get('/', obtenirProjets);
router.get('/:id', obtenirProjet);
router.put('/:id', modifierProjet);
router.delete('/:id', supprimerProjet);

module.exports = router;