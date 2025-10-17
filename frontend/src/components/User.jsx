import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from "react-router-dom";
import UploadImage from "../components/UploadImage";


const User = () => {
    const [currentUser, setCurrentUser] = useState();
    const [infosOfUser, setInfosOfUser] = useState();
    const [firstNameInput, setFirstNameInput] = useState('');
    const [lastNameInput, setLastNameInput] = useState('');
    const [passwordInput, setPassword] = useState('');

    // Récupérer les infos de l'utilisateur connecté
    useEffect(() => {
        const getInfos = async () => {
            try {

                const response = await axios.get("http://localhost:4000/api/users/getInfos", { withCredentials: true });
                console.log("Réponse API:", response.data);

                setInfosOfUser(response.data)
                setCurrentUser(response.data);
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
            setLastNameInput(currentUser.lastname || '');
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
                lastname: lastNameInput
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
                    lastname: lastNameInput,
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
            <div className="bg-gradient-to-br from-zinc-50 to-zinc-100 min-h-screen p-4 md:p-8 flex flex-col lg:flex-row gap-4 md:gap-8 items-center lg:items-start justify-center">
                {/* Profile Card */}
                <div className="bg-gradient-to-br from-purple-400 to-purple-500 p-4 md:p-8 rounded-2xl w-full max-w-[500px] flex-col flex items-center shadow-xl">


                    <UploadImage
                        infosOfUser={infosOfUser}
                        setInfosOfUser={setInfosOfUser}
                    />





                    {/* Name Section */}
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-8 w-full">
                        <div className="backdrop-blur-sm bg-white/30 p-3 md:p-4 rounded-2xl shadow-lg hover:bg-white/40 transition-all duration-300 flex-1 text-center">
                            <span className="text-white text-lg md:text-xl font-bold">{currentUser?.data.name || "Unknown"}</span>
                        </div>
                        <div className="backdrop-blur-sm bg-white/30 p-3 md:p-4 rounded-2xl shadow-lg hover:bg-white/40 transition-all duration-300 flex-1 text-center">
                            <span className="text-white text-lg md:text-xl font-bold">{currentUser?.data.lastname || "Unknown"}</span>
                        </div>
                    </div>

                    {/* User Info */}
                    <div className="w-full space-y-4 mt-8">
                        <div className="backdrop-blur-sm bg-white/30 p-4 rounded-2xl shadow-lg hover:bg-white/40 transition-all duration-300">
                            <span className="text-white text-xl font-bold">
                                Email: {currentUser?.data?.email || "Unknown"}
                            </span>
                        </div>
                        <div className="backdrop-blur-sm bg-white/30 p-4 rounded-2xl shadow-lg hover:bg-white/40 transition-all duration-300">
                            <span className="text-white text-xl font-bold">
                                Phone: {currentUser?.data?.num ? `0${currentUser.data.num}` : "Unknown"}
                            </span>
                        </div>
                        <div className="backdrop-blur-sm bg-white/30 p-4 rounded-2xl shadow-lg hover:bg-white/40 transition-all duration-300">
                            <span className="text-white text-xl font-bold">
                                Role: {currentUser?.data?.role || "Unknown"}
                            </span>
                        </div>
                    </div>

                    {/* Application Button */}
                    <div className="mt-8 w-full">
                        <Link to="/user_panel2" className="block">
                            <button className="w-full backdrop-blur-sm bg-purple-600/90 p-4 rounded-2xl shadow-lg text-white text-xl font-bold hover:bg-purple-700/90 transition-all duration-300 flex items-center justify-center gap-2">
                                Applications <span className="text-2xl">➡️</span>
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Edit Profile Section */}
                <div className="flex flex-col gap-4 md:gap-8 w-full lg:w-auto">
                    {/* Change Information Form */}
                    <div className="bg-white p-4 md:p-8 rounded-2xl shadow-xl w-full max-w-[900px]">
                        <h2 className="text-2xl md:text-4xl font-bold text-purple-600 mb-4 md:mb-8">Update Your Profile</h2>
                        <div className="bg-gradient-to-br from-purple-400 to-purple-500 p-8 rounded-2xl space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                                {/* Input Fields */}
                                {[
                                    { label: "First Name", value: firstNameInput, onChange: setFirstNameInput },
                                    { label: "Last Name", value: lastNameInput, onChange: setLastNameInput },
                                    { label: "Password", value: passwordInput, onChange: setPassword, type: "password" }
                                ].map((field) => (
                                    <div key={field.label} className="space-y-2">
                                        <label className="block text-white text-lg font-semibold bg-white/20 p-2 rounded-xl">
                                            {field.label}
                                        </label>
                                        <input
                                            type={field.type || "text"}
                                            value={field.value}
                                            onChange={(e) => field.onChange(e.target.value)}
                                            className="w-full h-12 rounded-xl px-4 border-2 border-transparent focus:border-purple-600 outline-none transition-all duration-300"
                                            placeholder={`Enter your ${field.label.toLowerCase()}`}
                                        />
                                    </div>
                                ))}
                            </div>

                            {/* Save Button */}
                            <button
                                onClick={handleChange}
                                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all duration-300 text-xl mt-6"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>

                    {/* Reception Box */}
                    <div className="bg-white p-4 md:p-8 rounded-2xl shadow-xl w-full max-w-[900px]">
                        <h2 className="text-2xl md:text-4xl font-bold text-purple-600 mb-4 md:mb-8">Messages</h2>
                        <div className="bg-gradient-to-br from-purple-400 to-purple-500 rounded-2xl p-6">
                            <div className="bg-white/10 backdrop-blur-sm h-[400px] rounded-xl overflow-hidden">
                                <div className="h-full overflow-y-auto scrollbar-hide p-4 space-y-4">
                                    {Array.from({ length: 15 }).map((_, i) => (
                                        <div
                                            key={i}
                                            className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-all duration-300"
                                        >
                                            Message {i + 1}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default User;
