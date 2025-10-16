const express = require('express')
const router = express.Router();
const compagnies = require('../controllers/companies.controller')
const verifyToken = require('../middleware/auth.middleware');
const checkRole = require('../middleware/role.middleware');
const multer = require('multer');
const path = require('path')
const db = require('../models')
const Company = db.companies;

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

// multer config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../../uploads_company/')); 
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
            return res.status(400).send({ message: "No file was uploaded." });
        }

        const userId = req.user.id;
        const imagePath = `/uploads_company/${req.file.filename}`;

        const updatedUser = await Company.update({ profile_image: imagePath }, { where: { id: userId } });

        if (updatedUser[0] === 1) {
            res.status(200).send({ message: 'Image uploaded successfully.', profile_image: imagePath });
        } else {
            console.log(updatedUser)
            res.status(404).send({ message: "Company not found or not updated." });
        }
    } catch (err) {
        console.error("Error when upload image: ", err)
    res.status(500).send({ message: "Error during image upload.", error: err.message });
    }
})

module.exports = router;