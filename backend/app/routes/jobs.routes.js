const express = require('express')
const router = express.Router();
const jobs = require('../controllers/jobs.controller')


// créer nv job
router.post("/", jobs.create);
// récupérer tous les jobs
router.get("/", jobs.findAll);
// recupérer un job par son id
router.get("/:id", jobs.findOne);
// mettre à jour un job par son id
router.put("/:id", jobs.update);
// supprimer un job par son id
router.delete("/:id", jobs.delete);
// supprimer tous les jobs
router.delete("/", jobs.deleteAll);

module.exports = router;