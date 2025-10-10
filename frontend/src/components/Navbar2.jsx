import React, { useState, useEffect } from 'react';

export default function Navbar() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("authToken");
        if (token) {
            setIsAuthenticated(true);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("authToken");
        setIsAuthenticated(false);
        setMenuOpen(false);
    };

    return (
        <div className="navbar bg-white shadow-md">
            <nav className="flex justify-between items-center px-6 py-4">
                <h1 className="text-2xl font-bold">MonSite</h1>

                <div className="relative flex items-center gap-x-4">
                    {isAuthenticated ? (
                        <div className="relative">
                            <button
                                onClick={() => setMenuOpen(!menuOpen)}
                                className="bg-green-500 text-white font-semibold px-6 py-2 rounded"
                            >
                                Vous êtes connecté
                            </button>

                            {menuOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-lg z-10">
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                                    >
                                        Se déconnecter
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <a href="/login" className="font-bold text-xl hover:underline">Connexion</a>
                            <button className="bg-purple-500 hover:bg-purple-700 text-white font-semibold px-6 py-2 rounded">
                                S'inscrire
                            </button>
                        </>
                    )}
                </div>
            </nav>
        </div>
    );
}
