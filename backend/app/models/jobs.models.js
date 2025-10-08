module.exports = (sequelize, DataTypes) => {
    const Job = sequelize.define("job", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        title: {
            type: DataTypes.STRING
        },
        description: {
            type: DataTypes.TEXT
        },
        salary: {
            type: DataTypes.INTEGER
        },
        location: {
            type: DataTypes.STRING
        },
        company_id: {
            type: DataTypes.INTEGER
        }
        
    }, {
        tableName: 'jobs',
        timestamps: false // désactiver car la table a seulement created_at
    });
    return Job;
};