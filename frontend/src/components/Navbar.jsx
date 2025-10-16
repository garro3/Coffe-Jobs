
import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";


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
                    console.log("RESPONSE DATA : ", response.data)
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



    const onDisconnect = async () => {
        try {
            await axios.post("http://localhost:4000/api/users/logout")
            window.location.reload()
        } catch (err) {
            console.log(err)
        }
    }

    const fullProfile = {
        id: infosOfUser?.data.id,
        name: infosOfUser?.data.name,
        approved: infosOfUser?.data.approved || false,
        email: infosOfUser?.data.email || "",
        role: infosOfUser?.data.role || "",
        location: infosOfUser?.data.location || "",
        siret: infosOfUser?.data.siret || "",
        description: infosOfUser?.data.description || "",
    }

    console.log("USER INFO", fullProfile)

    return (

        <div className="bg-zinc-50 p-4 border border-zinc-500/20">
            <nav className="text-zinc-900 flex items-center justify-between">
                {/* Logo + liens principaux */}
                <div className="flex items-center font-black gap-x-12 text-2xl">
                    <p className="ml-6">
                        <span className="text-purple-600 text-3xl">C</span>offeeJob
                    </p>
                    <ul className="flex gap-x-10 font-normal text-lg">
                        <li className="text-zinc-600 hover:text-zinc-900"><Link to="/">Home page</Link></li>
                        <li className="text-zinc-600 hover:text-zinc-900"><Link to="/searchjob">Find a job</Link></li>
                        <li className="text-zinc-600 hover:text-zinc-900"><Link to="/">Enterprise</Link></li>
                    </ul>
                </div>

                {/* Connexion + bouton */}
                {isConnected ?
                    (
                        <div className="flex flex-col">
                            <div className="relative flex items-center gap-x-4">
                                <p className="text-zinc-700">Hello, {fullProfile.name}! Want to get a job today?</p>
                                <button onClick={() => setProfilClick(!profilClick)} className="z-10">
                                    <img src={`http://localhost:4000${infosOfUser?.data?.profile_image || 'user.png'}`} alt="" className="w-10 h-10 rounded-full border object-cover" />
                                </button>
                                <span class="absolute top-0.5 right-0.5 grid min-h-[24px] min-w-[24px] translate-x-2/4 -translate-y-2/4 z-15 place-items-center rounded-full bg-red-700 py-1 px-1 text-xs font-medium leading-none text-white content-['']">
                                    5
                                </span>


                            </div>
                            {/* Menu déroulant */}
                            {profilClick && (
                                <div className="absolute bg-zinc-50 border border-zinc-500/20 p-6 mt-14 ml-40.5 w-44 h-auto rounded z-5">
                                    <p className="mb-2 text-center bg-red-800/80 border border-red-900 rounded-lg text-white">{fullProfile.role == "admin" ? `Administrator` : `${fullProfile.role}`}</p>
                                    <div className="bg-zinc-200 h-0.5 rounded mb-2"></div>
                                    <ul>
                                        {fullProfile.role == "admin" && <li className="text-red-900 font-semibold hover:bg-zinc-200 rounded"><Link to="/admin">Admin Panel</Link></li>}
                                        {fullProfile.role == "recrutor" && <li className="text-purple-900 font-semibold hover:bg-zinc-200 rounded"><Link to="/company">Companie Panel</Link></li>}

                                        <li className="hover:bg-zinc-200 rounded"><button><Link to="/user_panel">Profil</Link></button></li>
                                        <li className="hover:bg-zinc-200 rounded" onClick={onDisconnect}><button>Logout</button></li>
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
                                <Link to="/register">Sign Up</Link>
                            </button>
                        </div>
                    )}

            </nav>
        </div>
    )
}

export default Navbar;