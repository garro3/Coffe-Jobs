const express = require('express')
const router = express.Router();
const applications = require('../controllers/applications.controller')

// créer nv application
router.post("/", applications.create);
// récupérer tous les applications
router.get("/", applications.findAll);
// recupérer une application par son id
router.get("/:id", applications.findOne);
// mettre à jour une application par son id
router.put("/:id", applications.update);
// supprimer une application par son id
router.delete("/:id", applications.delete);
// supprimer tous les applications
router.delete("/", applications.deleteAll);

module.exports = router;