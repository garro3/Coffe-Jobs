
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const User = () => {
    const [userInfo, setUserInfo] = useState(null);
    const [error, setError] = useState(null);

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
                margin: "100px auto",
                position: "relative",
                backgroundColor: "#a855f7",
                borderRadius: "20px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                paddingTop: "150px",
                marginTop: "200px",
            }}
        >
            {/* Cercle avec photo de profil */}
            <div
                style={{
                    width: "300px",
                    height: "300px",
                    backgroundColor: "white",
                    borderRadius: "50%",
                    border: "2px solid black",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "2rem",
                    color: "#a855f7",
                    fontWeight: "bold",
                    position: "absolute",
                    top: "-160px",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                }}
            >
                <img
                    src="/profil(1).png"
                    alt="Avatar"
                    style={{
                        width: "98%",
                        height: "98%",
                        borderRadius: "50%",
                        objectFit: "cover",
                    }}
                />
            </div>

            {/* Informations de l'utilisateur */}
            <h1
                style={{
                    fontSize: "2rem",
                    color: "black",
                    backgroundColor: "#ffffffff",
                    borderRadius: "50px",
                    padding: "10px 20px",
                }}
            >
                {userInfo ? `${userInfo.name}` : 'Chargement...'}
            </h1>
            <h2
                style={{
                    fontSize: "2rem",
                    color: "black",
                    backgroundColor: "#ffffffff",
                    borderRadius: "50px",
                    padding: "10px 20px",
                    alignSelf: "flex-start",
                    marginLeft: "50px",
                    marginTop: "20px",
                }}
            >
                {userInfo ? `Téléphone: ${userInfo.num || 'Non renseigné'}` : 'Chargement...'}
            </h2>
            <h3
                style={{
                    fontSize: "2rem",
                    color: "black",
                    backgroundColor: "#ffffffff",
                    borderRadius: "50px",
                    padding: "10px 20px",
                    alignSelf: "flex-start",
                    marginLeft: "50px",
                    marginTop: "20px",
                }}
            >
                {userInfo ? `Email: ${userInfo.email}` : 'Chargement...'}
            </h3>
            <h4
                style={{
                    fontSize: "2rem",
                    color: "black",
                    backgroundColor: "#ffffffff",
                    borderRadius: "50px",
                    padding: "10px 20px",
                    alignSelf: "flex-start",
                    marginLeft: "50px",
                    marginTop: "20px",
                }}
            >
                {userInfo ? `Rôle: ${userInfo.role === 'admin' ? 'Administrateur' : 
                            userInfo.role === 'recruiter' ? 'Recruteur' : 
                            'Candidat'}` : 'Chargement...'}
            </h4>
            
            {error && (
                <div style={{
                    color: 'red',
                    backgroundColor: '#ffffffff',
                    padding: '10px 20px',
                    borderRadius: '50px',
                    marginTop: '20px'
                }}>
                    {error}
                </div>
            )}
        </div>
    );
};

export default User;