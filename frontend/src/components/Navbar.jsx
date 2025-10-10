import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons';


const Navbar = () => {

    const [isConnected, setIsConnected] = useState();
    const [infosOfUser, setInfosOfUser] = useState();
    const [profilClick, setProfilClick] = useState(false);

    useEffect(() => {
        // récupérer les informations de l'utilisateur
        const getInfos = async () => {
            try {
                const response = await axios.get("http://localhost:4000/api/users/getInfos");
                if (response) {
                    setIsConnected(true)
                    setInfosOfUser(response.data)
                }
            } catch (err) {
                if (err.status === 401) {
                    console.log("User not connected")
                }
                console.log(err)
            }
        }
        getInfos()

    }, [])
    console.log(isConnected)

    const onDisconnect = async () => {
        try{
            await axios.post("http://localhost:4000/api/users/logout")
            window.location.reload()
        }catch(err){
            console.log(err)
        }
    }


    return (

        <div className="bg-zinc-200 p-10">
            <nav className="text-zinc-900 flex items-center justify-between">
                {/* Logo + liens principaux */}
                <div className="flex items-center font-black gap-x-12 text-5xl">
                    <p>
                        <span className="text-purple-600 text-7xl">C</span>offeeJob
                    </p>
                    <ul className="flex gap-x-[20px] font-bold text-xl">
                        <li><a href="" className="hover:underline">Home</a></li>
                        <li><a href="" className="hover:underline">Annonce</a></li>
                        <li><a href="" className="hover:underline">Entreprise</a></li>
                    </ul>
                </div>

                {/* Connexion + bouton */}
                {isConnected ?
                    (
                        <div className="flex flex-col">
                            <div className="flex items-center gap-x-4">
                                <p>Hello, {infosOfUser.name} !</p>
                                <button onClick={() => setProfilClick(!profilClick)}><FontAwesomeIcon icon={faUser} size="xl" /></button>

                            </div>
                            {profilClick && (
                                <div className="absolute bg-zinc-200 p-4 mt-8 w-44 h-auto rounded">
                                    <p className="mb-2">{infosOfUser.role == "admin" ? `You're an Administrator` : `You're an ${infosOfUser.role}`}</p>
                                    <div className="bg-zinc-400 h-0.5 rounded mb-2"></div>
                                    <ul>
                                        {infosOfUser.role == "admin" && <li className="text-red-900 font-semibold">Admin Panel</li>}
                                        <li>Profil</li>
                                        <li><button onClick={onDisconnect}>Logout</button></li>
                                    </ul>
                                </div>
                            )}

                        </div>
                    )
                    :
                    (
                        <div className="flex items-center gap-x-4">
                            <Link to="/login">Sign In</Link>
                            <button className="bg-purple-500 hover:bg-purple-700 text-white font-semibold px-6 py-2 rounded">
                                <Link to="/login">Sign Up</Link>
                            </button>
                        </div>
                    )}

            </nav>
        </div>
    )
}

export default Navbar;