const db = require('../models')
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken")
require('dotenv').config();
const User = db.users;

// Créer un nouveau user
exports.create = async (req, res) => {
    if (!req.body.email) {
        return res.status(400).send({ message: "L'email ne peut pas être vide !" });
    }

    const existingUser = await User.findOne({ where: { email: req.body.email } });
    if (existingUser) {
        return res.status(400).send({ message: "Un utilisateur avec cet email existe déjà !" });
    }

    // encryption bcrypt
    const hashpass = await bcrypt.hash(req.body.password_hash, 10)

    const user = {
        name: req.body.name || "",
        email: req.body.email,
        password_hash: hashpass,
        role: req.body.role || "applicant",
        num: req.body.num || null
    }

    User.create(user)
        .then(data => res.status(201).send(data))
        .catch(err => res.status(500).send({
            message: err.message || "Erreur lors de la création du user"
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

        res.status(200).send({ message: "Connexion etablished" })

    } catch (err) {
        res.status(500).send({ message: `Error when login: ${err}` });
    }
}

// Login unifié (user ou company)
exports.unifiedLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("=== UNIFIED LOGIN DEBUG ===");
        console.log("Email:", email);
        console.log("Password:", password ? "***" : "EMPTY");
        
        // 1. Chercher d'abord dans users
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

        // 2. Si pas trouvé dans users, chercher dans companies
        const existingCompany = await db.companies.findOne({ where: { email } });
        console.log("Company found:", existingCompany ? "YES" : "NO");
        if (existingCompany) {
            console.log("Company data:", { id: existingCompany.id, email: existingCompany.email, role: existingCompany.role });
            
            // Vérifier si c'est un hash bcrypt ou mot de passe en clair
            let isPasswordValid = false;
            if (existingCompany.password_hash.startsWith('$2b$')) {
                // C'est un hash bcrypt
                isPasswordValid = await bcrypt.compare(password, existingCompany.password_hash);
            } else {
                // C'est un mot de passe en clair (fallback temporaire)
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

        // 3. Si rien trouvé ou mot de passe incorrect
        console.log("=== LOGIN FAILED ===");
        return res.status(401).send({ message: "Invalid email or password" });

    } catch (err) {
        console.log("=== LOGIN ERROR ===", err);
        res.status(500).send({ message: `Error when login: ${err}` });
    }
}

exports.getInfosByEmail = async (req, res) => {
    const user = await User.findOne({ where: { email: req.user.email } });
    if (!user) {
        return res.status(404).send({ message: "User not found" });
    }
    res.status(200).send(user);
}
// Récupérer tous les users avec leurs applications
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
exports.update = (req, res) => {
    const id = req.params.id;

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