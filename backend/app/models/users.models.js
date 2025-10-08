module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define("user", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.STRING
        },
        email: {
            type: DataTypes.STRING
        },
        password_hash: {
            type: DataTypes.TEXT
        },
        role: {
            type: DataTypes.STRING
        },
        num: {
            type: DataTypes.INTEGER
        }
        
    }, {
        tableName: 'users',
        timestamps: false // pas de colonnes timestamps dans la table
    });
    return User;
};