const express = require('express')
const router = express.Router();
const users = require('../controllers/users.controller')
const verifyToken = require("../middleware/auth.middleware");
const checkRole = require('../middleware/role.middleware');
const multer = require('multer');
const path = require('path');
const db = require('../models')
const User = db.users;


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
router.get("/:id", verifyToken, checkRole('admin'), users.findOne);

// mettre à jour un user par son id
router.put("/:id", verifyToken, users.update);
// supprimer un user par son id
router.delete("/:id", verifyToken, checkRole('admin'), users.delete);

// multer config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../../uploads/')); // Chemin absolu
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`)
    }
})

const upload = multer({ storage })

// route pour upload l'image
router.post('/upload-profile-image', verifyToken, upload.single('profile_image'), async (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).send({ message: "Aucun fichier n'a été uploadé" });
        }

        const userId = req.user.id;
        const imagePath = `/uploads/${req.file.filename}`;

        const updatedUser = await User.update({ profile_image: imagePath }, { where: { id: userId } });

        if (updatedUser[0] === 1) {
            res.status(200).send({ message: 'Image uploadée avec succès', profile_image: imagePath });
        } else {
            console.log(updatedUser)
            res.status(404).send({ message: "Utilisateur introuvable ou non mis à jour" });
        }
    } catch (err) {
        console.error("Error when upload image: ", err)
        res.status(500).send({ message: "Erreur lors de l'upload de l'image", error: err.message });
    }
})

module.exports = router;