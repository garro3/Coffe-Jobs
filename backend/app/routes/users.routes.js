const express = require('express')
const router = express.Router();
const users = require('../controllers/users.controller')
const verifyToken = require("../middleware/auth.middleware");


// créer nv user
router.post("/", users.create);
// login user
router.post("/login", users.login);
// récupérer tous les users
router.get("/", verifyToken, users.findAll);
// recupérer un user par son id
router.get("/:id", users.findOne);
// récupérer un user par son email
router.get("/getInfos", verifyToken, users.getInfosByEmail);
// mettre à jour un user par son id
router.put("/:id", verifyToken, users.update);
// supprimer un user par son id
router.delete("/:id", verifyToken, users.delete);

module.exports = router;