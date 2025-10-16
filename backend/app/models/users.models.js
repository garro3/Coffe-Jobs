module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define("user", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                len: [2, 50], // le nom doit contenir entre 2 et 50 caractères
                is: /^[a-zA-ZÀ-ÿ '-]+$/i // le nom ne doit contenir que des lettres, espaces, apostrophes et tirets
            }
        },
        lastname: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                len: [2, 50], // le nom doit contenir entre 2 et 50 caractères
                is: /^[a-zA-ZÀ-ÿ '-]+$/i // le nom ne doit contenir que des lettres, espaces, apostrophes et tirets
            }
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
        num: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                isNumeric: true, // doit contenir uniquement des chiffres
                len: [10, 15],
                customValidator(value) {
                    if (!/^\+?[0-9]{10,15}$/.test(value)) {
                        throw new Error("Phone number must be valid and contain only digits, optionally starting with +.");
                    }
                }
            }
        },
        profile_image: { 
            type: DataTypes.STRING,
            allowNull: true, 
            
        }

    }, {
        tableName: 'users',
        timestamps: false // pas de colonnes timestamps dans la table
    });
    return User;
};