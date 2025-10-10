module.exports = (sequelize, DataTypes) => {
    const Application = sequelize.define("application", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        message: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        job_id: {
            type: DataTypes.INTEGER
        }

    }, {
        tableName: 'applications',
        timestamps: false // désactiver car la table a seulement created_at
    });
    return Application;
};