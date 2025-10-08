const { Sequelize } = require('sequelize');

// créer la connexion à la base de donnée
const sequelize = new Sequelize('jobboard4', 'mysql', '2410', {
    host: 'localhost',
    dialect: 'mysql'
})

// faire un objet db pour centraliser la connexion sequelize et les modèles
const db = {}
// donne accès à la bibliothèque sequelize
db.Sequelize = Sequelize;
// contient l'instance de connexion à la BDD
db.sequelize = sequelize;

// charger tous les modèles
db.jobs = require('./jobs.models.js')(sequelize, Sequelize.DataTypes);
db.users = require('./users.models.js')(sequelize, Sequelize.DataTypes);
db.companies = require('./companies.models.js')(sequelize, Sequelize.DataTypes);
db.applications = require('./applications.models.js')(sequelize, Sequelize.DataTypes);

// Relations entre les modèles
// Company -> Job (une company a plusieurs jobs)
db.companies.hasMany(db.jobs, { 
    foreignKey: 'company_id',
    as: 'jobs'
});
db.jobs.belongsTo(db.companies, { 
    foreignKey: 'company_id',
    as: 'company'
});

// User -> Application (un user a plusieurs applications)
db.users.hasMany(db.applications, { 
    foreignKey: 'user_id',
    as: 'applications'
});
db.applications.belongsTo(db.users, { 
    foreignKey: 'user_id',
    as: 'user'
});

// Job -> Application (un job a plusieurs applications)
db.jobs.hasMany(db.applications, { 
    foreignKey: 'job_id',
    as: 'applications'
});
db.applications.belongsTo(db.jobs, { 
    foreignKey: 'job_id',
    as: 'job'
});

module.exports = db;