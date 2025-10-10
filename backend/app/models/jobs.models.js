module.exports = (sequelize, DataTypes) => {
    const Job = sequelize.define("job", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        salary: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 0,
                isNumeric: true,
                isInt: true
            }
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