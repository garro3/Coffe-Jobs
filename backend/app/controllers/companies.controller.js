const db = require('../models')
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken")
require('dotenv').config();
const Company = db.companies;

// Créer une nouvelle company
exports.create = async (req, res) => {
    if(!req.body.name){
        return res.status(400).send({ message: "Le nom de l'entreprise ne peut pas être vide mon reuf !"});
    }

    try {
        // Vérifier si email déjà utilisé
        const existingCompany = await Company.findOne({ where: { email: req.body.email } });
        if (existingCompany) {
            return res.status(400).send({ message: "Une entreprise avec cet email existe déjà !" });
        }

        // Hacher le mot de passe
        const hashpass = await bcrypt.hash(req.body.password_hash, 10);

        const company = {
            name: req.body.name,
            location: req.body.location || "",
            siret: req.body.siret || "",
            approved: req.body.approved || false,
            email: req.body.email || "",
            password_hash: hashpass,
            role: req.body.role || "recrutor",
            description: req.body.description || ""
        }

        const data = await Company.create(company);
        res.status(201).send(data);
    } catch (err) {
        res.status(500).send({
            message: err.message || "Erreur lors de la création de la company"
        });
    }
}

// Login d'une enterprise
exports.login = async (req, res) => {
    try {
        // on vérifie si l'utilisateur existe dans la bdd
        const existingUser = await Company.findOne({ where: { email: req.body.email } });
        

        if (!existingUser) {
            console.log("existing companie or not : ", existingUser)
            return res.send({ message: "This company doesn't exist" })
        }

        const isPasswordValid = await bcrypt.compare(req.body.password, existingUser.password_hash);
        if (!isPasswordValid) {
            return res.status(401).send({ message: "Invalid password!" })
        }

        const token = jwt.sign({
            id: existingUser.id,
            email: existingUser.email,
        },
            process.env.JWT_TOKEN, { expiresIn: '1h' });

        res.cookie('token', token, {
            httpOnly: true
        })

        res.status(200).send({ message: "Connexion etablished", type: "success" })

    } catch (err) {
        res.status(500).send({ message: `Error when login: ${err}`, type: "error" });
    }
}

// Récupérer toutes les companies avec leurs jobs
exports.findAll = (req, res) => {
    Company.findAll({
        include: [{ 
            model: db.jobs, 
            as: 'jobs' 
        }]
    })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
        message: err.message || "Erreur lors de la récupération des companies"
    }))
}

// Récupérer une company par ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Company.findByPk(id, {
        include: [{ 
            model: db.jobs, 
            as: 'jobs' 
        }]
    })
    .then(data => {
        if(data) {
            res.send(data);
        } else {
            res.status(404).send({
                message: `Company avec l'id=${id} introuvable !`
            });
        }
    })
    .catch(err => res.status(500).send({
        message: "Erreur lors de la récupération de la company id=" + id
    }))
}

// Mettre à jour une company
exports.update = (req, res) => {
    const id = req.params.id;

    Company.update(req.body, {
        where: { id: id }
    })
    .then(num => {
        if(num == 1) {
            res.send({
                message: "Company mise à jour avec succès !"
            });
        } else {
            res.send({
                message: `Impossible de mettre à jour la company avec l'id=${id}. Company introuvable ou req.body vide !`
            });
        }
    })
    .catch(err => res.status(500).send({
        message: "Erreur lors de la mise à jour de la company id=" + id
    }))
}

// Supprimer une company
exports.delete = async (req, res) => {
  const id = req.params.id;
  const t = await db.sequelize.transaction();
  try {
    // récupérer les jobs liés à la company
    const jobs = await db.jobs.findAll({ where: { company_id: id }, transaction: t });
    const jobIds = jobs.map(j => j.id);

    // supprimer les applications liées aux jobs (si existent)
    if (jobIds.length) {
      await db.applications.destroy({ where: { job_id: jobIds }, transaction: t });
    }

    // supprimer les jobs
    await db.jobs.destroy({ where: { company_id: id }, transaction: t });

    // supprimer la company
    const num = await db.companies.destroy({ where: { id }, transaction: t });

    await t.commit();

    if (num === 1) return res.status(200).send({ message: "Company et données liées supprimées." });
    return res.status(404).send({ message: `Company id=${id} introuvable.` });

  } catch (err) {
    await t.rollback();
    console.error(err);
    return res.status(500).send({ message: `Impossible de supprimer la company id=${id} (${err.message})` });
  }
}