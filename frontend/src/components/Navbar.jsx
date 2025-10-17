
import axios from "axios";
import { useEffect, useRef } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
    const [isConnected, setIsConnected] = useState();
    const [infosOfUser, setInfosOfUser] = useState();
    const [profilClick, setProfilClick] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const profileRef = useRef(null);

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

    useEffect(() => {
        const handleClickOutside = (e) => {
            console.log("handle click outside")
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setProfilClick(false);
            }
        };
        const handleEscape = (e) => {
            if (e.key === 'Escape') { setProfilClick(false) };
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('touchstart', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, []);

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

    let actualRole = "";
    if (fullProfile.role === "admin") {
        actualRole = "Administrator";
    } else if (fullProfile.role === "recrutor") {
        actualRole = "Company";
    } else if (fullProfile.role === "applicant") {
        actualRole = "Applicant";
    }

    console.log(infosOfUser?.data?.profile_image)


    return (
        <div className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">

                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="flex items-center space-x-2 group">
                            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-lg">
                                <span className="text-white font-bold text-lg transition-transform duration-300 group-hover:scale-125">C</span>
                            </div>
                            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent transition-all duration-300 group-hover:from-purple-700 group-hover:to-blue-700">
                                offeeJob
                            </span>
                        </Link>
                    </div>

                    {/* Navigation Links - Desktop */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link
                                to="/"
                                className="relative text-gray-600 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 group"
                            >
                                <span className="relative z-10 flex items-center">
                                    <svg class="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m4 12 8-8 8 8M6 10.5V19a1 1 0 0 0 1 1h3v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3h3a1 1 0 0 0 1-1v-8.5" />
                                    </svg>
                                    <span className="relative z-10">Home</span>
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-blue-100 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600 group-hover:w-full transition-all duration-300"></div>
                            </Link>
                            <Link
                                to="/searchjob"
                                className="relative text-gray-600 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 group"
                            >
                                <span className="relative z-10 flex items-center">
                                    <svg className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    Find Jobs
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-blue-100 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600 group-hover:w-full transition-all duration-300"></div>
                            </Link>
                            <Link
                                to="/compagnies"
                                className="relative text-gray-600 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 group"
                            >
                                <span className="relative z-10 flex items-center">
                                    <svg className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H5m4 0v-5a1 1 0 011-1h4a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                    Companies
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-blue-100 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600 group-hover:w-full transition-all duration-300"></div>
                            </Link>
                        </div>
                    </div>

                    {/* User Section */}
                    <div className="hidden md:block">
                        {isConnected ? (
                            <div className="flex items-center space-x-4">
                                <div className="text-sm text-gray-600">
                                    Hello, <span className="font-semibold text-gray-900">{fullProfile.name}</span>!
                                </div>

                                {/* Profile Dropdown */}
                                <div className="relative">
                                    <button
                                        onClick={() => setProfilClick(!profilClick)}
                                        className="relative flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                                    >
                                        <div className="relative">
                                            <img
                                                src={`${infosOfUser?.data?.profile_image !== null && "http://localhost:4000" + infosOfUser?.data?.profile_image || '/user.png'}`}
                                                alt="Profile"
                                                className="w-10 h-10 rounded-full border-2 border-gray-200 object-cover"
                                            />
                                        </div>
                                    </button>

                                    {/* Dropdown Menu */}
                                    {profilClick && (
                                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50" ref={profileRef}>
                                            {/* Role Badge */}
                                            <div className="px-4 py-2 border-b border-gray-100">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${fullProfile.role === "admin"
                                                    ? "bg-red-100 text-red-800"
                                                    : fullProfile.role === "recrutor"
                                                        ? "bg-purple-100 text-purple-800"
                                                        : "bg-blue-100 text-blue-800"
                                                    }`}>
                                                    {actualRole}
                                                </span>
                                            </div>

                                            {/* Menu Items */}
                                            <div className="py-1">
                                                {fullProfile.role === "admin" && (
                                                    <Link
                                                        to="/admin"
                                                        className="flex items-center px-4 py-2 text-sm text-red-700 hover:bg-red-50 transition-colors duration-200"
                                                    >
                                                        <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                        </svg>
                                                        Admin Panel
                                                    </Link>
                                                )}
                                                {fullProfile.role === "recrutor" && (
                                                    <Link
                                                        to="/company"
                                                        className="flex items-center px-4 py-2 text-sm text-purple-700 hover:bg-purple-50 transition-colors duration-200"
                                                    >
                                                        <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H5m4 0v-5a1 1 0 011-1h4a1 1 0 011 1v5m-4 0h4" />
                                                        </svg>
                                                        Company Panel
                                                    </Link>
                                                )}
                                                <Link
                                                    to="/user_panel"
                                                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                                                >
                                                    <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                    </svg>
                                                    Profile
                                                </Link>
                                                <button
                                                    onClick={onDisconnect}
                                                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                                                >
                                                    <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                    </svg>
                                                    Logout
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link
                                    to="/login"
                                    className="text-gray-600 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/register"
                                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium px-6 py-2 rounded-lg text-sm transition-all duration-200 transform hover:scale-105"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-purple-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-purple-500 transition-colors duration-200"
                        >
                            <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                {mobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden bg-white border-t border-gray-200">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            <Link
                                to="/"
                                className="relative block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-purple-600 hover:bg-gray-50 transition-all duration-300 group overflow-hidden"
                            >
                                <span className="relative z-10">Home</span>
                                <div className="absolute left-0 top-0 w-1 h-0 bg-gradient-to-b from-purple-600 to-blue-600 group-hover:h-full transition-all duration-300"></div>
                            </Link>
                            <Link
                                to="/searchjob"
                                className="relative block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-purple-600 hover:bg-gray-50 transition-all duration-300 group overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center">
                                    <svg className="w-4 h-4 mr-3 transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    Find Jobs
                                </span>
                                <div className="absolute left-0 top-0 w-1 h-0 bg-gradient-to-b from-purple-600 to-blue-600 group-hover:h-full transition-all duration-300"></div>
                            </Link>
                            <Link
                                to="/compagnies"
                                className="relative block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-purple-600 hover:bg-gray-50 transition-all duration-300 group overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center">
                                    <svg className="w-4 h-4 mr-3 transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H5m4 0v-5a1 1 0 011-1h4a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                    Companies
                                </span>
                                <div className="absolute left-0 top-0 w-1 h-0 bg-gradient-to-b from-purple-600 to-blue-600 group-hover:h-full transition-all duration-300"></div>
                            </Link>
                        </div>

                        {/* Mobile user section */}
                        {isConnected ? (
                            <div className="pt-4 pb-3 border-t border-gray-200">
                                <div className="flex items-center px-5">
                                    <div className="flex-shrink-0">
                                        <img
                                            className="h-10 w-10 rounded-full border-2 border-gray-200 object-cover"
                                            src={`http://localhost:4000${infosOfUser?.data?.profile_image || '/user.png'}`}
                                            alt="Profile"
                                        />
                                    </div>
                                    <div className="ml-3">
                                        <div className="text-base font-medium text-gray-800">{fullProfile.name}</div>
                                        <div className="text-sm font-medium text-gray-500">{fullProfile.email}</div>
                                    </div>
                                </div>
                                <div className="mt-3 px-2 space-y-1">
                                    {fullProfile.role === "admin" && (
                                        <Link
                                            to="/admin"
                                            className="block px-3 py-2 rounded-md text-base font-medium text-red-700 hover:bg-red-50 transition-colors duration-200"
                                        >
                                            Admin Panel
                                        </Link>
                                    )}
                                    {fullProfile.role === "recrutor" && (
                                        <Link
                                            to="/company"
                                            className="block px-3 py-2 rounded-md text-base font-medium text-purple-700 hover:bg-purple-50 transition-colors duration-200"
                                        >
                                            Company Panel
                                        </Link>
                                    )}
                                    <Link
                                        to="/user_panel"
                                        className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                                    >
                                        Profile
                                    </Link>
                                    <button
                                        onClick={onDisconnect}
                                        className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="pt-4 pb-3 border-t border-gray-200 px-2 space-y-1">
                                <Link
                                    to="/login"
                                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-purple-600 hover:bg-gray-50 transition-colors duration-200"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/register"
                                    className="block px-3 py-2 rounded-md text-base font-medium bg-gradient-to-r from-purple-600 to-blue-600 text-white text-center transition-all duration-200"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </nav>
        </div>
    )
}

export default Navbar;