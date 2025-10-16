import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from "react-router-dom";

const User2 = () => {
    const [currentUser, setCurrentUser] = useState();

    const [firstNameInput, setFirstNameInput] = useState('');
    const [lastNameInput, setLastNameInput] = useState('');
    const [passwordInput, setPassword] = useState('');

    // Récupérer les infos de l'utilisateur connecté
    useEffect(() => {
        const getInfos = async () => {
            try {
                const response = await axios.get("http://localhost:4000/api/users/getInfos", { withCredentials: true });
                console.log("Réponse API:", response.data);
                setCurrentUser(response.data); // Sequelize renvoie directement l'utilisateur
            } catch (err) {
                console.log(err);
            }
        };
        getInfos();
    }, []);

    // Initialiser les inputs avec les infos de l'utilisateur
    useEffect(() => {
        if (currentUser) {
            setFirstNameInput(currentUser.name || '');
            setLastNameInput(currentUser.lastName || '');
        }
    }, [currentUser]);

    const handleChange2 = async () => {
        try {
            const userId = currentUser?.data?.id;
            if (!userId) {
                alert("Impossible de mettre à jour : ID utilisateur manquant.");
                return;
            }

            if (!passwordInput) {
                alert("Veuillez saisir un nouveau mot de passe ");
                return;
            }

            const payload = {
                password_hash: passwordInput
            };


            const response = await axios.put(
                `http://localhost:4000/api/users/${userId}`,
                payload,
                { withCredentials: true }
            );


            console.log("Utilisateur mis à jour :", response.data);

            setPassword("");


            // Mise à jour locale pour affichage immédiat
            setCurrentUser(prev => ({
                ...prev,
                data: {
                    ...prev.data,
                    name: firstNameInput,
                    lastName: lastNameInput,
                    password: passwordInput
                }
            }));

            alert("Données modifiées dans la base !");
        } catch (err) {
            console.error("Erreur :", err);
            alert("Échec de la mise à jour.");
        }
    };



    console.log("currentUser", currentUser)

    return (
        <div>
            <div class="bg-zinc-100 h-screen items-center justify-center flex">
                <div class="bg-gradient-to-b from-purple-300 to-purple-400  p-5 rounded-xl w-[500px] flex-col flex items-center">
                    <button class=" bg-purple-400 rounded-full w-60 h-60  border border-black mt-10 "></button>

                    <div class="flex gap-10 mt-10">
                        <div>
                            <a class="text-white text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit"><span>{currentUser?.data.name || "Inconnu"}</span></a>


                        </div>
                        <div>
                            <a class=" text-white text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit"> <span>{currentUser?.data.lastName || "Inconnu"}</span></a>


                        </div>
                    </div>

                    <div className="w-full flex flex-col items-start px-4 mt-10">
                        <a className="text-white text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit">
                            Email: {currentUser?.data?.email || "Inconnu"}
                        </a>
                        <a className=" text-white text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit">
                            Phone: 0{currentUser?.data?.num || "Inconnu"}
                        </a>
                        <a className="text-white text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit">
                            Role: {currentUser?.data?.role || "Inconnu"}
                        </a>
                    </div>


                    <div class="flex justify-center w-full mt-4">
                        <button class="text-white text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit flex items-center justify-center"> <Link to="/user_panel">➡️User Setting</Link></button>
                    </div>
                </div>

                <div class="bg-zinc-100  flex items-center justify-center ">

                    <div class=" h-[85%] w-[900px] flex flex-row items-start    ">

                        <div>
                            <a class="  mb-15 font-bold text-3xl ml-10">Waiting answer</a>
                            <div class="bg-gradient-to-b from-purple-300 to-purple-400 h-[650px] w-[300px] p-5 rounded-xl ml-10">
                                <div class="flex gap-30 mb-5">

                                </div>
                            </div>
                        </div>

                        <div>
                            <a class="  mb-15 font-bold text-3xl ml-5">Refused</a>
                            <div class="bg-gradient-to-b ml-5 from-purple-300 to-purple-400 h-[650px] w-[300px] p-5 rounded-xl">
                                <div class="flex gap-30 mb-5">

                                </div>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>


    );
};
export default User2;
