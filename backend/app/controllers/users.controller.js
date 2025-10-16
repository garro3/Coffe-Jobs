const db = require('../models')
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken")
require('dotenv').config();
const User = db.users;
const Company = db.companies;

// Créer un nouveau user
exports.create = async (req, res) => {
    if (!req.body.email) {
    return res.status(400).send({ message: "Email cannot be empty." });
    }

    const existingUser = await User.findOne({ where: { email: req.body.email } });
    if (existingUser) {
        return res.status(400).send({ message: "A user with this email already exists." });
    }

    // encryption bcrypt
    const hashpass = await bcrypt.hash(req.body.password_hash, 10)

    const roleChoosen = req.body.role !== "applicant" || "recrutor" ? "applicant" : req.body.role;

    const user = {
        name: req.body.name || "",
        lastname: req.body.lastname || "",
        email: req.body.email,
        password_hash: hashpass,
        role: roleChoosen || "applicant",
        num: req.body.num || null
    }

    User.create(user)
        .then(data => res.status(201).send(data))
        .catch(err => res.status(500).send({
            message: err.message || "An error occurred while creating the user."
        }))
}

// Login d'un utilisateur
exports.login = async (req, res) => {
    try {
        // on vérifie si l'utilisateur existe dans la bdd
        const existingUser = await User.findOne({ where: { email: req.body.email } });

        if (!existingUser) {
            return res.status(404).send({ message: "This account doesn't exist" })
        }

        const isPasswordValid = await bcrypt.compare(req.body.password, existingUser.password_hash);
        if (!isPasswordValid) {
            return res.status(401).send({ message: "Invalid password!" })
        }

        const token = jwt.sign({
            id: existingUser.id,
            email: existingUser.email,
            role: existingUser.role,
        },
            process.env.JWT_TOKEN, { expiresIn: '1h' });

        res.cookie('token', token, {
            httpOnly: true
        })

    res.status(200).send({ message: "Connection established." })

    } catch (err) {
        res.status(500).send({ message: `Error when login: ${err}` });
    }
}

exports.unifiedLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("=== UNIFIED LOGIN DEBUG ===");
        console.log("Email:", email);
        console.log("Password:", password ? "***" : "EMPTY");

        const existingUser = await User.findOne({ where: { email } });
        console.log("User found:", existingUser ? "YES" : "NO");
        if (existingUser) {
            console.log("User data:", { id: existingUser.id, email: existingUser.email, role: existingUser.role });
            const isPasswordValid = await bcrypt.compare(password, existingUser.password_hash);
            console.log("User password valid:", isPasswordValid);
            if (isPasswordValid) {
                const token = jwt.sign({
                    id: existingUser.id,
                    email: existingUser.email,
                    role: existingUser.role,
                    type: 'user'
                }, process.env.JWT_TOKEN, { expiresIn: '1h' });

                res.cookie('token', token, { httpOnly: true });
                return res.status(200).send({
                    message: "Connexion etablished",
                    type: 'user',
                    role: existingUser.role
                });
            }
        }

        const existingCompany = await db.companies.findOne({
            where: { email },
            attributes: ['id', 'email', 'password_hash', 'role', 'name'] // on ignore siret
        });

        console.log("Company found:", existingCompany ? "YES" : "NO");
        if (existingCompany) {
            console.log("Company data:", { id: existingCompany.id, email: existingCompany.email, role: existingCompany.role });

            let isPasswordValid = false;
            if (existingCompany.password_hash.startsWith('$2b$')) {
                isPasswordValid = await bcrypt.compare(password, existingCompany.password_hash);
            } else {
                isPasswordValid = (password === existingCompany.password_hash);
                console.log("WARNING: Using plain text password comparison!");
            }

            console.log("Company password valid:", isPasswordValid);
            if (isPasswordValid) {
                const token = jwt.sign({
                    id: existingCompany.id,
                    email: existingCompany.email,
                    role: existingCompany.role,
                    type: 'company'
                }, process.env.JWT_TOKEN, { expiresIn: '1h' });

                res.cookie('token', token, { httpOnly: true });
                return res.status(200).send({
                    message: "Connexion etablished",
                    type: 'company',
                    role: existingCompany.role
                });
            }
        }

        return res.status(401).send({ message: "Invalid email or password" });

    } catch (err) {
        res.status(500).send({ message: `Error when login: ${err}` });
    }
}

exports.getInfosByEmail = async (req, res) => {
    try {
        const email = req.user.email;
        const userType = req.user.type;

        if (userType === 'company') {
            const company = await Company.findOne({ where: { email } });
            if (company) {
                return res.status(200).send({
                    type: 'company',
                    data: company
                });
            } else {
                return res.status(404).send({ message: "Company not found" });
            }
        } else {
            const user = await User.findOne({ where: { email } });
            if (user) {
                return res.status(200).send({
                    type: 'user',
                    data: user
                });
            } else {
                return res.status(404).send({ message: "User not found" });
            }
        }

    } catch (err) {
        console.log("Error in getInfosByEmail:", err);
        res.status(500).send({ message: "Error retrieving user/company info" });
    }
}

exports.findAll = (req, res) => {
    User.findAll({
        include: [{
            model: db.applications,
            as: 'applications',
            include: [{
                model: db.jobs,
                as: 'job'
            }]
        }]
    })
        .then(data => res.send(data))
        .catch(err => res.status(500).send({
            message: err.message || "Erreur lors de la récupération des users"
        }))
}

// Récupérer un user par ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    User.findByPk(id, {
        include: [{
            model: db.applications,
            as: 'applications',
            include: [{
                model: db.jobs,
                as: 'job'
            }]
        }]
    })
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `User avec l'id=${id} introuvable !`
                });
            }
        })
        .catch(err => res.status(500).send({
            message: "Erreur lors de la récupération du user id=" + id
        }))
}

// Mettre à jour un user
exports.update = async (req, res) => {
    const id = req.params.id;

    if (req.body.password_hash) {
        req.body.password_hash = await bcrypt.hash(req.body.password_hash, 10);
    }

    User.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "User mis à jour avec succès !"
                });
            } else {
                res.send({
                    message: `Impossible de mettre à jour le user avec l'id=${id}. User introuvable ou req.body vide !`
                });
            }
        })
        .catch(err => res.status(500).send({
            message: "Erreur lors de la mise à jour du user id=" + id
        }))
}

// Supprimer un user
exports.delete = (req, res) => {
    const id = req.params.id;

    User.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "User supprimé avec succès !"
                });
            } else {
                res.send({
                    message: `Impossible de supprimer le user avec l'id=${id}. User introuvable !`
                });
            }
        })
        .catch(err => res.status(500).send({
            message: "Impossible de supprimer le user id=" + id
        }))
}