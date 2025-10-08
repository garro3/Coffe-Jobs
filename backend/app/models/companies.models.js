module.exports = (sequelize, DataTypes) => {
    const Company = sequelize.define("company", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.STRING
        },
        location: {
            type: DataTypes.STRING
        },
        description: {
            type: DataTypes.TEXT
        }
        
    }, {
        tableName: 'companies',
        timestamps: false // pas de colonnes timestamps dans la table
    });
    return Company;
};