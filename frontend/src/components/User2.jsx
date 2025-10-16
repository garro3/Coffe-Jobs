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

   
    console.log("currentUser", currentUser)

    return (
        <div>
            <div className="bg-gradient-to-br from-zinc-50 to-zinc-100 min-h-screen p-4 md:p-8 flex flex-col lg:flex-row gap-4 md:gap-8 items-center lg:items-start justify-center">
                {/* Profile Card */}
                <div className="bg-gradient-to-br from-purple-400 to-purple-500 p-4 md:p-8 rounded-2xl w-full max-w-[500px] flex-col flex items-center shadow-xl">
                    {/* Profile Picture */}
                    <div className="relative">
                        <button className="bg-white rounded-full w-48 h-48 border-4 border-purple-200 shadow-lg hover:scale-105 transition-transform duration-300 overflow-hidden">
                            {/* Add profile picture here */}
                        </button>
                        <div className="absolute -bottom-2 right-0 bg-purple-600 p-2 rounded-full shadow-lg">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                            </svg>
                        </div>
                    </div>

                    {/* Name Section */}
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-8 w-full">
                        <div className="backdrop-blur-sm bg-white/30 p-3 md:p-4 rounded-2xl shadow-lg hover:bg-white/40 transition-all duration-300 flex-1 text-center">
                            <span className="text-white text-lg md:text-xl font-bold">{currentUser?.data.name || "Unknown"}</span>
                        </div>
                        <div className="backdrop-blur-sm bg-white/30 p-3 md:p-4 rounded-2xl shadow-lg hover:bg-white/40 transition-all duration-300 flex-1 text-center">
                            <span className="text-white text-lg md:text-xl font-bold">{currentUser?.data.lastName || "Unknown"}</span>
                        </div>
                    </div>

                    {/* User Info */}
                    <div className="w-full space-y-4 mt-8">
                        {[
                            { label: "Email", value: currentUser?.data?.email },
                            { label: "Phone", value: currentUser?.data?.num ? `0${currentUser.data.num}` : null },
                            { label: "Role", value: currentUser?.data?.role }
                        ].map((item) => (
                            <div key={item.label} className="backdrop-blur-sm bg-white/30 p-4 rounded-2xl shadow-lg hover:bg-white/40 transition-all duration-300">
                                <span className="text-white text-lg md:text-xl font-bold">
                                    {item.label}: {item.value || "Unknown"}
                                </span>
                            </div>
                        ))}
                    </div>


                    {/* Settings Button */}
                    <div className="mt-8 w-full">
                        <Link to="/user_panel" className="block">
                            <button className="w-full backdrop-blur-sm bg-purple-600/90 p-4 rounded-2xl shadow-lg text-white text-xl font-bold hover:bg-purple-700/90 transition-all duration-300 flex items-center justify-center gap-2">
                                User Settings <span className="text-2xl">⚙️</span>
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Applications Status Section */}
                <div className="flex flex-col md:flex-row gap-4 md:gap-8 w-full max-w-[1200px]">
                    {/* Waiting Applications */}
                    <div className="flex-1 w-full">
                        <h2 className="text-2xl md:text-3xl font-bold text-purple-600 mb-4">Waiting Answers</h2>
                        <div className="bg-gradient-to-br from-purple-400 to-purple-500 p-4 md:p-6 rounded-2xl shadow-xl">
                            <div className="bg-white/10 backdrop-blur-sm min-h-[500px] max-h-[650px] rounded-xl overflow-hidden">
                                <div className="h-full overflow-y-auto p-4 space-y-4">
                                    {/* Add waiting applications here */}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Refused Applications */}
                    <div className="flex-1 w-full">
                        <h2 className="text-2xl md:text-3xl font-bold text-purple-600 mb-4">Refused</h2>
                        <div className="bg-gradient-to-br from-purple-400 to-purple-500 p-4 md:p-6 rounded-2xl shadow-xl">
                            <div className="bg-white/10 backdrop-blur-sm min-h-[500px] max-h-[650px] rounded-xl overflow-hidden">
                                <div className="h-full overflow-y-auto p-4 space-y-4">
                                    {/* Add refused applications here */}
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
