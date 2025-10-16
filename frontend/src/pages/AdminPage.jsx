import { useEffect, useState } from "react";
import axios from "axios";
import ListUser from "../components/admin_components/ListUser";
import CreateUser from "../components/admin_components/CreateUser";
import ListCompanies from "../components/admin_components/ListCompanies";
import AdminApprobation from "../components/admin_components/AdminApprobation";
import UploadImage from "../components/UploadImage";

const AdminPage = () => {
    const [choose, setChoose] = useState("");
    const [currentUser, setCurrentUser] = useState()

    useEffect(() => {
        const getInfos = async () => {
            try {
                const response = await axios.get("http://localhost:4000/api/users/getInfos")
                setCurrentUser(response.data)
            } catch (err) {
                console.log(err)
            }
        }
        getInfos()
    }, [])

    console.log("currentUser", currentUser)

    const menuItems = [
        {
            category: "User Management",
            items: [
                { id: "list_user", label: "Users List", icon: "👥" },
                { id: "create_user", label: "Create User", icon: "➕" }
            ]
        },
        {
            category: "Company Management", 
            items: [
                { id: "list_enterprise", label: "Companies List", icon: "🏢" },
                { id: "admin_approb", label: "Approve Companies", icon: "✅" },
                { id: "create_enterprise", label: "Create Company", icon: "🏗️" }
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {currentUser?.data.role === "admin" ? (
                <div className="flex">

                    <div className="w-72 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 min-h-screen shadow-xl">

                        <div className="p-6 border-b border-blue-700/30">
                            <div className="flex items-center space-x-3 mb-2">
                                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">⚡</span>
                                </div>
                                <div>
                                    <h1 className="text-white text-xl font-bold">Admin Panel</h1>
                                    <p className="text-blue-200 text-sm">v1.2.0</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border-b border-blue-700/30">
                            <div className="flex items-center space-x-3">
                                <img 
                                    src={`${currentUser?.data?.profile_image !== null && "http://localhost:4000" + currentUser?.data?.profile_image || '/user.png'}`}
                                    alt="Admin"
                                    className="w-12 h-12 rounded-full border-2 border-blue-300/30 object-cover"
                                />
                                <div>
                                    <h3 className="text-white font-medium">{currentUser?.data?.name}</h3>
                                    <p className="text-blue-200 text-sm">Administrator</p>
                                </div>
                            </div>
                        </div>

                        <nav className="p-6 space-y-6">
                            {menuItems.map((section, index) => (
                                <div key={index}>
                                    <h3 className="text-blue-200 text-xs font-semibold uppercase tracking-wider mb-3">
                                        {section.category}
                                    </h3>
                                    <ul className="space-y-1">
                                        {section.items.map((item) => (
                                            <li key={item.id}>
                                                <button
                                                    onClick={() => setChoose(item.id)}
                                                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                                                        choose === item.id
                                                            ? 'bg-white/15 text-white border-l-4 border-blue-300'
                                                            : 'text-blue-100 hover:bg-white/10 hover:text-white'
                                                    }`}
                                                >
                                                    <span className="text-lg">{item.icon}</span>
                                                    <span className="font-medium">{item.label}</span>
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </nav>

                        <div className="mx-6 mb-6 p-4 bg-white/10 rounded-lg border border-white/20">
                            <h4 className="text-white font-medium mb-2">Quick Stats</h4>
                            <div className="grid grid-cols-2 gap-2 text-blue-200 text-sm">
                                <div>
                                    <div className="font-semibold text-white">24</div>
                                    <div>Users</div>
                                </div>
                                <div>
                                    <div className="font-semibold text-white">8</div>
                                    <div>Companies</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1">
                        <div className="bg-white border-b border-gray-200 px-8 py-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h1 className="text-2xl font-semibold text-gray-900">
                                        {choose === "" && "Dashboard"}
                                        {choose === "list_user" && "Users Management"}
                                        {choose === "create_user" && "Create New User"}
                                        {choose === "list_enterprise" && "Companies Management"}
                                        {choose === "admin_approb" && "Company Approvals"}
                                        {choose === "create_enterprise" && "Create New Company"}
                                    </h1>
                                    <p className="text-gray-600 mt-1">
                                        {choose === "" && "Welcome to your administration dashboard"}
                                        {choose === "list_user" && "View and manage all registered users"}
                                        {choose === "create_user" && "Add a new user to the system"}
                                        {choose === "list_enterprise" && "View and manage all companies"}
                                        {choose === "admin_approb" && "Review and approve pending companies"}
                                        {choose === "create_enterprise" && "Register a new company"}
                                    </p>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="relative">
                                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4 19h7v2H4a2 2 0 01-2-2V5a2 2 0 012-2h16a2 2 0 012 2v5h-2V5H4v14z" />
                                            </svg>
                                        </button>
                                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                                    </div>
                                    <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>

                        
                        <div className="p-8">
                            {choose === "" && (
                                <div className="max-w-4xl mx-auto">
                                    
                                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white mb-8">
                                        <h2 className="text-3xl font-bold mb-2">Welcome back, {currentUser?.data?.name}!</h2>
                                        <p className="text-blue-100 text-lg">Manage your platform efficiently from this control center</p>
                                    </div>

                                    
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-600">Total Users</p>
                                                    <p className="text-3xl font-bold text-gray-900">24</p>
                                                </div>
                                                <div className="p-3 bg-blue-100 rounded-lg">
                                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-600">Active Companies</p>
                                                    <p className="text-3xl font-bold text-gray-900">8</p>
                                                </div>
                                                <div className="p-3 bg-green-100 rounded-lg">
                                                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H5m4 0v-5a1 1 0 011-1h4a1 1 0 011 1v5m-4 0h4" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-600">Pending Approvals</p>
                                                    <p className="text-3xl font-bold text-gray-900">3</p>
                                                </div>
                                                <div className="p-3 bg-yellow-100 rounded-lg">
                                                    <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    
                                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Management</h3>
                                        <UploadImage />
                                    </div>
                                </div>
                            )}

                            {choose === "list_user" && <ListUser />}
                            {choose === "create_user" && <CreateUser />}
                            {choose === "list_enterprise" && <ListCompanies />}
                            {choose === "admin_approb" && <AdminApprobation />}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50">
                    <div className="text-center">
                        <div className="mx-auto w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-6">
                            <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v2m0-2h2m-2 0H10m12-4V7a4 4 0 00-4-4H6a4 4 0 00-4 4v6a4 4 0 004 4h8a4 4 0 004-4z" />
                            </svg>
                        </div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">Access Denied</h1>
                        <h2 className="text-xl text-gray-600 mb-6">You don't have permission to access this page</h2>
                        <p className="text-gray-500">This area is restricted to administrators only.</p>
                    </div>
                </div>
            )}
        </div>
    )
}
export default AdminPage;