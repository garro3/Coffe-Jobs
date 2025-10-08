const express = require('express')
const router = express.Router();
const compagnies = require('../controllers/compagnies.controller')

// créer nv compagnie
router.post("/", compagnies.create);
// récupérer tous les compagnies
router.get("/", compagnies.findAll);
// recupérer une compagnie par son id
router.get("/:id", compagnies.findOne);
// mettre à jour une compagnie par son id
router.put("/:id", compagnies.update);
// supprimer une compagnie par son id
router.delete("/:id", compagnies.delete);
// supprimer tous les compagnies
router.delete("/", compagnies.deleteAll);

module.exports = router;