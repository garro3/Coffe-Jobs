const db = require('../models')
const Application = db.applications;

// Créer une nouvelle application
exports.create = (req, res) => {
    if(!req.body.user_id || !req.body.job_id){
    return res.status(400).send({ message: "user_id and job_id are required."});
    }

    const application = {
        message: req.body.message || "",
        user_id: req.body.user_id,
        job_id: req.body.job_id
    }

    Application.create(application)
    .then(data => res.status(201).send(data))
    .catch(err => res.status(500).send({
        message: err.message || "An error occurred while creating the application."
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
        message: err.message || "An error occurred while retrieving applications."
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
                message: `Application with id=${id} not found.`
            });
        }
    })
    .catch(err => res.status(500).send({
        message: "An error occurred while retrieving the application id=" + id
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
        message: err.message || "An error occurred while retrieving user applications."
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
                message: "Application updated successfully."
            });
        } else {
            res.send({
                message: `Unable to update the application with id=${id}. Application not found or no changes made.`
            });
        }
    })
    .catch(err => res.status(500).send({
        message: "An error occurred while updating the application id=" + id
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
                message: "Application deleted successfully."
            });
        } else {
            res.send({
                message: `Unable to delete the application with id=${id}. Application not found.`
            });
        }
    })
    .catch(err => res.status(500).send({
        message: "Unable to delete the application id=" + id
    }))
}