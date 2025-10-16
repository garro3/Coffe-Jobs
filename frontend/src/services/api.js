import axios from "axios";


axios.defaults.withCredentials = true;
axios.defaults.baseURL = "http://localhost:4000/api";

/**
 * Connexion unifiée (user ou company)
 * @param {string} email - Email de connexion
 * @param {string} password - Mot de passe
 * @returns {Promise<Object>} Réponse avec type (user/company) et rôle
 */
export const unifiedLogin = async (email, password) => {
    try {
        const response = await axios.post("/users/unified-login", { email, password });
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw new Error("Login failed. Please check your credentials and try again.");
    }
};

/**
 * Vérification du token d'authentification
 * @returns {Promise<Object>} Statut de validation du token
 */
export const checkAuth = async () => {
    try {
        const response = await axios.get("/users/checkAuth");
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw new Error("Authentication check failed. Please log in again.");
    }
};

/**
 * Déconnexion de l'utilisateur
 * @returns {Promise<Object>} Message de confirmation
 */
export const logout = async () => {
    try {
        const response = await axios.post("/users/logout");
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw new Error("Logout failed. Please try again.");
    }
};

/**
 * Récupération des infos utilisateur/company par email
 * @returns {Promise<Object>} Données utilisateur ou company
 */
export const getInfos = async () => {
    try {
        const response = await axios.get("/users/getInfos");
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw new Error("Failed to retrieve user or company information.");
    }
};

/**
 * Récupère tous les utilisateurs
 * @returns {Promise<Array>} Liste des utilisateurs
 */
export const getAllUsers = async () => {
    try {
        const response = await axios.get("/users");
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw new Error("Failed to retrieve users list.");
    }
};

/**
 * Récupère un utilisateur par ID
 * @param {number} id - ID de l'utilisateur
 * @returns {Promise<Object>} Données de l'utilisateur
 */
export const getUserById = async (id) => {
    try {
        const response = await axios.get(`/users/${id}`);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

/**
 * Crée un nouvel utilisateur
 * @param {Object} userData - Données utilisateur (name, email, password_hash, role, num)
 * @returns {Promise<Object>} Utilisateur créé
 */
export const createUser = async (userData) => {
    try {
        const response = await axios.post("/users", userData);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

/**
 * Met à jour un utilisateur
 * @param {number} id - ID de l'utilisateur
 * @param {Object} userData - Nouvelles données
 * @returns {Promise<Object>} Utilisateur mis à jour
 */
export const updateUser = async (id, userData) => {
    try {
        const response = await axios.put(`/users/${id}`, userData);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

/**
 * Supprime un utilisateur
 * @param {number} id - ID de l'utilisateur
 * @returns {Promise<Object>} Message de confirmation
 */
export const deleteUser = async (id) => {
    try {
        const response = await axios.delete(`/users/${id}`);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};




/**
 * Récupère toutes les companies
 * @returns {Promise<Array>} Liste des companies
 */
export const getAllCompanies = async () => {
    try {
        const response = await axios.get("/compagnies");
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

/**
 * Récupère une company par ID
 * @param {number} id - ID de la company
 * @returns {Promise<Object>} Données de la company
 */
export const getCompanyById = async (id) => {
    try {
        const response = await axios.get(`/compagnies/${id}`);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

/**
 * Crée une nouvelle company
 * @param {Object} companyData - Données company
 * @returns {Promise<Object>} Company créée
 */
export const createCompany = async (companyData) => {
    try {
        const response = await axios.post("/compagnies", companyData);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

/**
 * Met à jour une company
 * @param {number} id - ID de la company
 * @param {Object} companyData - Nouvelles données
 * @returns {Promise<Object>} Company mise à jour
 */
export const updateCompany = async (id, companyData) => {
    try {
        const response = await axios.put(`/compagnies/${id}`, companyData);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

/**
 * Supprime une company
 * @param {number} id - ID de la company
 * @returns {Promise<Object>} Message de confirmation
 */
export const deleteCompany = async (id) => {
    try {
        const response = await axios.delete(`/compagnies/${id}`);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};


/**
 * Récupère tous les jobs
 * @returns {Promise<Array>} Liste des jobs
 */
export const getAllJobs = async () => {
    try {
        const response = await axios.get("/jobs");
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

/**
 * Récupère un job par ID
 * @param {number} id - ID du job
 * @returns {Promise<Object>} Données du job
 */
export const getJobById = async (id) => {
    try {
        const response = await axios.get(`/jobs/${id}`);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

/**
 * Crée un nouveau job
 * @param {Object} jobData - Données du job
 * @returns {Promise<Object>} Job créé
 */
export const createJob = async (jobData) => {
    try {
        const response = await axios.post("/jobs", jobData);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

/**
 * Met à jour un job
 * @param {number} id - ID du job
 * @param {Object} jobData - Nouvelles données
 * @returns {Promise<Object>} Job mis à jour
 */
export const updateJob = async (id, jobData) => {
    try {
        const response = await axios.put(`/jobs/${id}`, jobData);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

/**
 * Supprime un job
 * @param {number} id - ID du job
 * @returns {Promise<Object>} Message de confirmation
 */
export const deleteJob = async (id) => {
    try {
        const response = await axios.delete(`/jobs/${id}`);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};


/**
 * Récupère toutes les applications
 * @returns {Promise<Array>} Liste des applications
 */
export const getAllApplications = async () => {
    try {
        const response = await axios.get("/applications");
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

/**
 * Récupère une application par ID
 * @param {number} id - ID de l'application
 * @returns {Promise<Object>} Données de l'application
 */
export const getApplicationById = async (id) => {
    try {
        const response = await axios.get(`/applications/${id}`);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

/**
 * Crée une nouvelle application
 * @param {Object} applicationData - Données de l'application
 * @returns {Promise<Object>} Application créée
 */
export const createApplication = async (applicationData) => {
    try {
        const response = await axios.post("/applications", applicationData);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

/**
 * Met à jour une application
 * @param {number} id - ID de l'application
 * @param {Object} applicationData - Nouvelles données
 * @returns {Promise<Object>} Application mise à jour
 */
export const updateApplication = async (id, applicationData) => {
    try {
        const response = await axios.put(`/applications/${id}`, applicationData);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

/**
 * Supprime une application
 * @param {number} id - ID de l'application
 * @returns {Promise<Object>} Message de confirmation
 */
export const deleteApplication = async (id) => {
    try {
        const response = await axios.delete(`/applications/${id}`);
        return response.data;
    } catch (err) {
        console.log("Error: ", err);
        throw err;
    }
};

