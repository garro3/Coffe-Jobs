const db = require('../models')
const User = db.users;

// Créer un nouveau user
exports.create = (req, res) => {
    if(!req.body.email){
        return res.status(400).send({ message: "L'email ne peut pas être vide boss !"});
    }

    const user = {
        name: req.body.name || "",
        email: req.body.email,
        password_hash: req.body.password_hash || "",
        role: req.body.role || "applicant",
        num: req.body.num || null
    }

    User.create(user)
    .then(data => res.status(201).send(data))
    .catch(err => res.status(500).send({
        message: err.message || "Erreur lors de la création du user"
    }))
}

// Récupérer tous les users avec leurs applications
exports.findAll = (req, res) => {
    User.findAll({
        include: [{ 
            model: db.applications, 
            as: 'applications',
            include: [{ 
                model: db.jobs, 
                as: 'job' 
            }]
        }]
    })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
        message: err.message || "Erreur lors de la récupération des users"
    }))
}

// Récupérer un user par ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    User.findByPk(id, {
        include: [{ 
            model: db.applications, 
            as: 'applications',
            include: [{ 
                model: db.jobs, 
                as: 'job' 
            }]
        }]
    })
    .then(data => {
        if(data) {
            res.send(data);
        } else {
            res.status(404).send({
                message: `User avec l'id=${id} introuvable !`
            });
        }
    })
    .catch(err => res.status(500).send({
        message: "Erreur lors de la récupération du user id=" + id
    }))
}

// Mettre à jour un user
exports.update = (req, res) => {
    const id = req.params.id;

    User.update(req.body, {
        where: { id: id }
    })
    .then(num => {
        if(num == 1) {
            res.send({
                message: "User mis à jour avec succès !"
            });
        } else {
            res.send({
                message: `Impossible de mettre à jour le user avec l'id=${id}. User introuvable ou req.body vide !`
            });
        }
    })
    .catch(err => res.status(500).send({
        message: "Erreur lors de la mise à jour du user id=" + id
    }))
}

// Supprimer un user
exports.delete = (req, res) => {
    const id = req.params.id;

    User.destroy({
        where: { id: id }
    })
    .then(num => {
        if(num == 1) {
            res.send({
                message: "User supprimé avec succès !"
            });
        } else {
            res.send({
                message: `Impossible de supprimer le user avec l'id=${id}. User introuvable !`
            });
        }
    })
    .catch(err => res.status(500).send({
        message: "Impossible de supprimer le user id=" + id
    }))
}