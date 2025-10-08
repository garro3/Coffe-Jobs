const db = require('../models')
const Job = db.jobs;

// Créer un nouveau job
exports.create = (req, res) => {
    if(!req.body.title){
        return res.status(400).send({ message: "Le titre ne peut pas être vide mon pote !"});
    }

    // préparer le nouveau job (en faisant un objet)
    const job = {
        title: req.body.title,
        description: req.body.description || "",
        salary: req.body.salary || null,
        location: req.body.location || "",
        company_id: req.body.company_id || null
    }

    // insère les données dans la base grâce à sequelize
    // ça l'envoi dans le model en question
    Job.create(job)
    .then(data => res.status(201).send(data))
    .catch(err => res.status(500).send({
        message: err.message || "Erreur lors de la création du job"
    }))
}

// Récupérer tous les jobs avec les entreprises
// le findAll récupère toutes les données de la table
exports.findAll = (req, res) => {
    Job.findAll({
        attributes: ['id', 'title', 'description', 'salary', 'location', 'company_id', 'created_at'],
        include: [{ 
            model: db.companies, 
            as: 'company',
            attributes: ['id', 'name', 'location', 'description']
        }]
    })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
        message: err.message || "Erreur lors de la récupération des jobs"
    }))
}

// Récupérer un job par ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Job.findByPk(id, {
        // le attributes spécifie les colonnes à inclure dans le résultat
        attributes: ['id', 'title', 'description', 'salary', 'location', 'company_id', 'created_at'],
        // le include est là pour inclure des infos d'une autre table (SQL JOIN en gros)
        include: [{ 
            model: db.companies, 
            as: 'company',
            attributes: ['id', 'name', 'location', 'description']
        }]
    })
    // si il trouve quelque chose, alors OK le job existe
    .then(data => {
        if(data) {
            res.send(data);
        // sinon ça veut dire que le job existe pas
        } else {
            res.status(404).send({
                message: `Job avec l'id=${id} introuvable !`
            });
        }
    })
    .catch(err => res.status(500).send({
        message: "Erreur lors de la récupération du job id=" + id
    }))
}

// Mettre à jour un job
exports.update = (req, res) => {
    const id = req.params.id;

    Job.update(req.body, {
        where: { id: id }
    })
    // si num == 1 alors la ligne a bien été mise à jour
    // si num == 0 alors ça veut dire que sequelize n'a pas trouver le job correspondant
    .then(num => {
        if(num == 1) {
            res.send({
                message: "Job mis à jour avec succès !"
            });
        } else {
            res.send({
                message: `Impossible de mettre à jour le job avec l'id=${id}. Job introuvable ou req.body vide !`
            });
        }
    })
    .catch(err => res.status(500).send({
        message: "Erreur lors de la mise à jour du job id=" + id
    }))
}

// Supprimer un job
exports.delete = (req, res) => {
    const id = req.params.id;

    Job.destroy({
        where: { id: id }
    })
    .then(num => {
        if(num == 1) {
            res.send({
                message: "Job supprimé avec succès !"
            });
        } else {
            res.send({
                message: `Impossible de supprimer le job avec l'id=${id}. Job introuvable !`
            });
        }
    })
    .catch(err => res.status(500).send({
        message: "Impossible de supprimer le job id=" + id
    }))
}