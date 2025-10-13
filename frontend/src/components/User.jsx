import React, { useEffect, useState } from 'react';
import axios from 'axios';

const User = () => {
    const [userInfo, setUserInfo] = useState(null);
    const [error, setError] = useState(null);
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        const getUserInfo = async () => {
            try {
                const response = await axios.get('http://localhost:4000/api/users/getInfos', {
                    withCredentials: true
                });
                setUserInfo(response.data);
            } catch (error) {
                console.error("Erreur:", error);
                setError(error.response?.data?.message || "Erreur de chargement");
            }
        };

        getUserInfo();
    }, []);

    return (
        <div
            style={{
                width: "70vw",
                height: "70vh",
                margin: "200px auto",
                position: "relative",
                backgroundColor: "#a855f7",
                borderRadius: "50px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                paddingTop: "130px",
            }}
        >
            {/* Nom utilisateur */}
            <div
                style={{
                    fontSize: "1.5rem",
                    color: "black",
                    backgroundColor: "#ffffff",
                    borderRadius: "50px",
                    padding: "10px 50px",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                    marginTop: "10px",
                    textAlign: "center",
                    width: "45%",
                    minWidth: "250px",
                }}
            >
                <h1>{userInfo ? `${userInfo.name} ${userInfo.lastname}` : 'Chargement...'}</h1>
            </div>

            {/* Conteneur horizontal */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "stretch", // pour égaliser la hauteur
                    gap: "20px",
                    width: "90%", // largeur totale du conteneur
                    marginTop: "30px",
                    flexWrap: "wrap", // rend responsive
                }}
            >
                {/* Bloc Détails */}
                <div
                    style={{
                        flex: "1 1 45%", // prend 45% min et s’ajuste
                        fontSize: "1.5rem",
                        color: "black",
                        backgroundColor: "#ffffff",
                        borderRadius: "30px",
                        padding: "40px 40px",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                        textAlign: "left",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",


                    }}
                >
                    <h2 style={{ marginBottom: "40px" }}>
                        {userInfo ? <><strong>Téléphone:</strong> 0{userInfo.num || 'Non renseigné'}</> : 'Chargement...'}
                    </h2>

                    <h3 style={{ marginBottom: "40px" }}>
                        {userInfo ? <><strong>Email:</strong> {userInfo.email}</> : 'Chargement...'}
                    </h3>
                    <h4 style={{ marginBottom: "40px" }}>
                        {userInfo ? <><strong>Rôle:</strong> {userInfo.role === 'admin' ? 'Administrateur' :
                            userInfo.role === 'recruiter' ? 'Recruteur' : 'Candidat'}</> : 'Chargement...'}
                    </h4>
                    <h5 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <strong>Mot de passe:</strong>
                        {userInfo ? <span>{showPassword ? userInfo.password || '********' : '••••••••'}</span> : 'Chargement...'}
                        {userInfo && (
                            <button
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    borderRadius: '10px',
                                    border: 'none',
                                    cursor: 'pointer',
                                    backgroundColor: '#a855f7',
                                    color: 'white',
                                    padding: '5px 10px'
                                }}
                            >
                                {showPassword ? 'Cacher' : 'Afficher'}
                            </button>
                        )}
                    </h5>
                </div>

                {/* Bloc Historique */}
                <div
                    style={{
                        flex: "1 1 45%", // prend 45% min et s’ajuste
                        fontSize: "1.5rem",
                        color: "black",
                        backgroundColor: "#ffffff",
                        borderRadius: "30px",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                        textAlign: "left",
                        padding: "20px 40px",
                        minWidth: "300px",
                        overflowY: "auto",
                    }}
                >
                    <h3 style={{ textAlign: "center", marginBottom: "10px" }}>Historique</h3>
                    <ul style={{ paddingLeft: "20px" }}>
                        <li>Connexion le 12/10/2025 à 09:30</li>
                        <li>Modification du profil le 11/10/2025</li>
                        <li>Connexion le 10/10/2025 à 14:12</li>
                        <li>Mot de passe changé le 09/10/2025</li>
                        <li>Connexion le 08/10/2025 à 16:45</li>
                        <li>Connexion le 07/10/2025 à 08:20</li>
                        <li>Connexion le 01/10/2025 à 12:10</li>
                    </ul>
                </div>
            </div>

            {/* Affichage erreur */}
            {error && (
                <div
                    style={{
                        color: 'red',
                        backgroundColor: '#ffffff',
                        padding: '10px 60px',
                        borderRadius: '50px',
                        marginTop: '20px',
                        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                    }}
                >
                    {error}
                </div>
            )}
        </div>
    );
};

export default User;
