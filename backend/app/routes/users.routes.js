const express = require('express')
const router = express.Router();
const users = require('../controllers/users.controller')

// créer nv user
router.post("/", users.create);
// récupérer tous les users
router.get("/", users.findAll);
// recupérer un user par son id
router.get("/:id", users.findOne);
// mettre à jour un user par son id
router.put("/:id", users.update);
// supprimer un user par son id
router.delete("/:id", users.delete);
// supprimer tous les users
router.delete("/", users.deleteAll);

module.exports = router;