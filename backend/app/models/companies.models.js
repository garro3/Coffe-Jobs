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
        partner: {
            type: DataTypes.BOOLEAN,
            allowNull: false,

        },
        location: {
            type: DataTypes.STRING,
            allowNull: true
        },
        siret: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        approved: {
            type: DataTypes.BOOLEAN,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true // doit être une adresse email valide
            }
        },
        password_hash: {
            type: DataTypes.TEXT
        },
        role: {
            type: DataTypes.STRING
        },
        profile_image: {
            type: DataTypes.STRING,
            allowNull: true,

        }

    }, {
        tableName: 'companies',
        timestamps: false // pas de colonnes timestamps dans la table
    });
    return Company;
};