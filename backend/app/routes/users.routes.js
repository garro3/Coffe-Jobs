const express = require('express')
const router = express.Router();
const users = require('../controllers/users.controller')
const verifyToken = require("../middleware/auth.middleware");
const checkRole = require('../middleware/role.middleware');


// récupérer un user par son email
router.get("/getInfos", verifyToken, users.getInfosByEmail);
// check si token tjs valide
router.get('/checkAuth', verifyToken, (req, res) => {
    res.status(200).send({ message: "Token valid" })
})
// déconnexion
router.post("/logout", (req, res) => {
    res.clearCookie('token');
    res.status(200).send({ message: "User deconnected" })
})
// créer nv user
router.post("/", users.create);
// login user
router.post("/login", users.login);
// login unifié (user ou company)
router.post("/unified-login", users.unifiedLogin);
// récupérer tous les users
router.get("/", verifyToken, users.findAll);
// recupérer un user par son id
router.get("/:id" , verifyToken, checkRole('admin'), users.findOne);

// mettre à jour un user par son id
router.put("/:id", verifyToken, checkRole('admin'), users.update);
// supprimer un user par son id
router.delete("/:id", verifyToken, checkRole('admin'), users.delete);

module.exports = router;