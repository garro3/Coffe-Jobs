import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from "react-router-dom";

const User = () => {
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

    const handleChange = async () => {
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
                password_hash: passwordInput,
                name: firstNameInput,
                lastName: lastNameInput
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
                        <button class="text-white text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit flex items-center justify-center"><Link to="/user_panel2">➡️Application</Link></button>
                    </div>
                </div>



                <div class="bg-zinc-100 h-screen items-center justify-center flex">
                    <div class=" h-[85%] w-[900px] flex-col flex items-center">
                        <a class="  mb-15 font-bold text-6xl">Change your informations</a>
                        <div class="bg-gradient-to-b from-purple-300 to-purple-400  p-5 rounded-xl">
                            <div class="flex gap-30 mb-5">
                                <div>
                                    <a class=" text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit flex flex-col">First Name</a>
                                    <input type="text" placeholder="Search" class=" bg-white w-60 h-10 rounded-lg "
                                        value={firstNameInput}
                                        onChange={e => setFirstNameInput(e.target.value)} />
                                </div>
                                <div>
                                    <a class="   text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit flex flex-col">Last Name</a>
                                    <input type="text" placeholder="Search" class=" bg-white w-60 h-10 rounded-lg "
                                        value={lastNameInput}
                                        onChange={e => setLastNameInput(e.target.value)} />
                                </div>
                            </div>
                            <div class="flex gap-30">
                                <div>
                                    <a class="    text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit flex flex-col">Password</a>
                                    <input type="text" placeholder="Search" class=" bg-white w-60 h-10 rounded-lg "
                                        value={passwordInput}
                                        onChange={e => setPassword(e.target.value)} />

                                </div>
                                <div>

                                    <button onClick={handleChange}
                                        class=" bg-green-400 square-full w-60 h-10 mt-12 rounded-xl font-bold text-2xl text-white  hover:border hover:border-black">Change</button>
                                </div>
                            </div>
                        </div>


                        <div className="bg-zinc-100 h-[600px] w-[500px] flex flex-col items-center p-4">
                            <h1 className="mt-2 font-bold text-4xl mb-4">Reception Box</h1>

                            {/* Zone scrollable - hauteur fixe + overflow visible en permanence */}
                            <div
                                className="bg-gradient-to-b from-purple-300 to-purple-400   max-w-[500px] overflow-y-scroll rounded-2xl border border-black h-[300px] p-4"
                                style={{
                                    scrollbarWidth: "none", // Firefox
                                    msOverflowStyle: "none" // IE 10+
                                }}
                            >
                                {Array.from({ length: 15 }).map((_, i) => (
                                    <div
                                        key={i}
                                        className="h-[80px] w-[400px] max-w-full flex-shrink-0 flex items-center  justify-center mb-5 rounded-md bg-zinc-100"
                                        style={{ WebkitScrollbar: "none" }} // Chrome/Safari
                                    >
                                        Item {i + 1}
                                    </div>
                                ))}
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

};
export default User;
