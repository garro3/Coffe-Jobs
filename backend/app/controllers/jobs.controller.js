const db = require('../models');
const Job = db.jobs;

// Créer un nouveau job
exports.create = (req, res) => {
  if (!req.body.title) {
    return res.status(400).send({ message: 'Job title cannot be empty.' });
  }

  // préparer le nouveau job (en faisant un objet)
  const job = {
    title: req.body.title,
    description: req.body.description || '',
    salary: req.body.salary || null,
    location: req.body.location || '',
    company_id: req.body.company_id || null,
  };

  // insère les données dans la base grâce à sequelize
  // ça l'envoi dans le model en question
  Job.create(job)
    .then((data) => res.status(201).send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || 'An error occurred while creating the job.',
      })
    );
};

// Récupérer tous les jobs avec les entreprises
// le findAll récupère toutes les données de la table
exports.findAll = (req, res) => {
  Job.findAll({
    attributes: [
      'id',
      'title',
      'description',
      'salary',
      'location',
      'company_id',
      'created_at',
    ],
    include: [
      {
        model: db.companies,
        as: 'company',
        attributes: [
          'id',
          'name',
          'location',
          'description',
          'partner',
          'approved',
        ],
      },
    ],
  })
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || 'An error occurred while retrieving jobs.',
      })
    );
};

// Récupérer un job par ID
exports.findOne = (req, res) => {
  const id = req.params.id;

  Job.findByPk(id, {
    // le attributes spécifie les colonnes à inclure dans le résultat
    attributes: [
      'id',
      'title',
      'description',
      'salary',
      'location',
      'company_id',
      'created_at',
    ],
    // le include est là pour inclure des infos d'une autre table (SQL JOIN en gros)
    include: [
      {
        model: db.companies,
        as: 'company',
        attributes: ['id', 'name', 'location', 'description'],
      },
    ],
  })
    // si il trouve quelque chose, alors OK le job existe
    .then((data) => {
      if (data) {
        res.send(data);
        // sinon ça veut dire que le job existe pas
      } else {
        res.status(404).send({
          message: `Job with id=${id} not found.`,
        });
      }
    })
    .catch((err) =>
      res.status(500).send({
        message: 'An error occurred while retrieving the job id=' + id,
      })
    );
};

// Mettre à jour un job
exports.update = (req, res) => {
  const id = req.params.id;

  Job.update(req.body, {
    where: { id: id },
  })
    // si num == 1 alors la ligne a bien été mise à jour
    // si num == 0 alors ça veut dire que sequelize n'a pas trouver le job correspondant
    .then((num) => {
      if (num == 1) {
        res.send({
          message: 'Job updated successfully.',
        });
      } else {
        res.send({
          message: `Unable to update the job with id=${id}. Job not found or no changes made.`,
        });
      }
    })
    .catch((err) =>
      res.status(500).send({
        message: 'An error occurred while updating the job id=' + id,
      })
    );
};

// Supprimer un job
exports.delete = (req, res) => {
  const id = req.params.id;

  Job.destroy({
    where: { id: id },
  })
    .then((num) => {
      if (num == 1) {
        res.send({
          message: 'Job deleted successfully.',
        });
      } else {
        res.send({
          message: `Unable to delete the job with id=${id}. Job not found.`,
        });
      }
    })
    .catch((err) =>
      res.status(500).send({
        message: 'Unable to delete the job id=' + id,
      })
    );
};
