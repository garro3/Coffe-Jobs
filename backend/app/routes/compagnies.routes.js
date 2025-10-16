const express = require('express')
const router = express.Router();
const compagnies = require('../controllers/companies.controller')
const verifyToken = require('../middleware/auth.middleware');
const checkRole = require('../middleware/role.middleware');

// créer nv compagnie
router.post("/", compagnies.create);
// login company
router.post("/login", compagnies.login);
// récupérer tous les compagnies
router.get("/", compagnies.findAll);
// recupérer une compagnie par son id
router.get("/:id", compagnies.findOne);

router.post("/login", compagnies.login);
// récupérer tous les users

// mettre à jour une compagnie par son id
router.put("/:id", verifyToken, checkRole(['recrutor', 'admin']), compagnies.update);
// supprimer une compagnie par son id
router.delete("/:id", verifyToken, checkRole('admin'), compagnies.delete);

module.exports = router;