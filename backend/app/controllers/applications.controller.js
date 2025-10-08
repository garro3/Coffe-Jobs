const db = require('../models')
const Application = db.applications;

// Créer une nouvelle application
exports.create = (req, res) => {
    if(!req.body.user_id || !req.body.job_id){
        return res.status(400).send({ message: "user_id et job_id sont obligatoires mon reuf !"});
    }

    const application = {
        message: req.body.message || "",
        user_id: req.body.user_id,
        job_id: req.body.job_id
    }

    Application.create(application)
    .then(data => res.status(201).send(data))
    .catch(err => res.status(500).send({
        message: err.message || "Erreur lors de la création de l'application"
    }))
}

// Récupérer toutes les applications avec user et job
exports.findAll = (req, res) => {
    Application.findAll({
        include: [
            { 
                model: db.users, 
                as: 'user' 
            },
            { 
                model: db.jobs, 
                as: 'job',
                include: [{ 
                    model: db.companies, 
                    as: 'company' 
                }]
            }
        ]
    })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
        message: err.message || "Erreur lors de la récupération des applications"
    }))
}

// Récupérer une application par ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Application.findByPk(id, {
        include: [
            { 
                model: db.users, 
                as: 'user' 
            },
            { 
                model: db.jobs, 
                as: 'job',
                include: [{ 
                    model: db.companies, 
                    as: 'company' 
                }]
            }
        ]
    })
    .then(data => {
        if(data) {
            res.send(data);
        } else {
            res.status(404).send({
                message: `Application avec l'id=${id} introuvable !`
            });
        }
    })
    .catch(err => res.status(500).send({
        message: "Erreur lors de la récupération de l'application id=" + id
    }))
}

// Récupérer toutes les applications d'un user
exports.findByUser = (req, res) => {
    const userId = req.params.userId;

    Application.findAll({
        where: { user_id: userId },
        include: [
            { 
                model: db.users, 
                as: 'user' 
            },
            { 
                model: db.jobs, 
                as: 'job',
                include: [{ 
                    model: db.companies, 
                    as: 'company' 
                }]
            }
        ]
    })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
        message: err.message || "Erreur lors de la récupération des applications du user"
    }))
}

// Mettre à jour une application
exports.update = (req, res) => {
    const id = req.params.id;

    Application.update(req.body, {
        where: { id: id }
    })
    .then(num => {
        if(num == 1) {
            res.send({
                message: "Application mise à jour avec succès !"
            });
        } else {
            res.send({
                message: `Impossible de mettre à jour l'application avec l'id=${id}. Application introuvable ou req.body vide !`
            });
        }
    })
    .catch(err => res.status(500).send({
        message: "Erreur lors de la mise à jour de l'application id=" + id
    }))
}

// Supprimer une application
exports.delete = (req, res) => {
    const id = req.params.id;

    Application.destroy({
        where: { id: id }
    })
    .then(num => {
        if(num == 1) {
            res.send({
                message: "Application supprimée avec succès !"
            });
        } else {
            res.send({
                message: `Impossible de supprimer l'application avec l'id=${id}. Application introuvable !`
            });
        }
    })
    .catch(err => res.status(500).send({
        message: "Impossible de supprimer l'application id=" + id
    }))
}