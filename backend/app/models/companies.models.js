module.exports = (sequelize, DataTypes) => {
    const Company = sequelize.define("company", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true

        },
        location: {
            type: DataTypes.STRING,
            allowNull: true
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        approved: {
            type: DataTypes.BOOLEAN,
            allowNull: false
        }

    }, {
        tableName: 'companies',
        timestamps: false // pas de colonnes timestamps dans la table
    });
    return Company;
};