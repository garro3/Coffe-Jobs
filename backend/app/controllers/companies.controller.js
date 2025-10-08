const db = require('../models')
const Company = db.companies;

// Créer une nouvelle company
exports.create = (req, res) => {
    if(!req.body.name){
        return res.status(400).send({ message: "Le nom de l'entreprise ne peut pas être vide mon reuf !"});
    }

    const company = {
        name: req.body.name,
        location: req.body.location || "",
        description: req.body.description || ""
    }

    Company.create(company)
    .then(data => res.status(201).send(data))
    .catch(err => res.status(500).send({
        message: err.message || "Erreur lors de la création de la company"
    }))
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
exports.delete = (req, res) => {
    const id = req.params.id;

    Company.destroy({
        where: { id: id }
    })
    .then(num => {
        if(num == 1) {
            res.send({
                message: "Company supprimée avec succès !"
            });
        } else {
            res.send({
                message: `Impossible de supprimer la company avec l'id=${id}. Company introuvable !`
            });
        }
    })
    .catch(err => res.status(500).send({
        message: "Impossible de supprimer la company id=" + id
    }))
}