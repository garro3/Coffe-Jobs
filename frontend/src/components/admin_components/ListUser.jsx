import axios from "axios"
import { useEffect, useState } from "react"

axios.defaults.withCredentials = true;

const ListUser = () => {

    const [users, setUsers] = useState([]);
    const [companies, setCompanies] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const [newUser, setNewUser] = useState("");
    const [newRole, setNewRole] = useState("");
    const [message, setMessage] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    const [page, setPage] = useState(1);
    const perPage = 6;
    
    // Filter users based on search term
    const filteredUsers = users.filter(user => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    const totalPages = Math.max(1, Math.ceil(filteredUsers.length / perPage));
    const paginatedUsers = filteredUsers.slice((page - 1) * perPage, page * perPage);

    useEffect(() => {
        const getAllUsers = async () => {
            try {
                const response = await axios.get("http://localhost:4000/api/users")
                const data = response.data
                const usersArray = Array.isArray(data) ? data : (data.rows || [])
                setUsers(usersArray)
            } catch (err) {
                console.log(err)
            }
        }
        getAllUsers()

        const getAllCompanies = async () => {
            try {
                const response = await axios.get(`http://localhost:4000/api/compagnies`);
                setCompanies(response.data)
            } catch (err) {
                console.log(err)
            }
        }
        getAllCompanies();

    }, [])

    const handleDelete = async (id) => {
        if (!window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
            return;
        }
        try {
            await axios.delete(`http://localhost:4000/api/users/${id}`)
            setUsers(users.filter(user => user.id !== id))
            setMessage("Utilisateur supprimé avec succès")
            setTimeout(() => setMessage(""), 3000)
        } catch (err) {
            console.log(err)
            setMessage("Erreur lors de la suppression")
            setTimeout(() => setMessage(""), 3000)
        }
    }

    const handleEdit = async (id) => {
        try {
            const response = await axios.get(`http://localhost:4000/api/users/${id}`)
            setCurrentUser(response.data)
        } catch (err) {
            console.log(err)
        }
    }

    const sendChange = async (id) => {
        if (newUser === "" && newRole === "") {
            setMessage("Veuillez remplir au moins un champ")
            setTimeout(() => setMessage(""), 3000)
            return;
        }

        try {
            const updateData = {};
            if (newUser !== "") updateData.name = newUser;
            if (newRole !== "") updateData.role = newRole;

            await axios({
                method: "put",
                url: `http://localhost:4000/api/users/${id}`,
                data: updateData
            })
            
            // Update local state
            setUsers(users.map(user => 
                user.id === id ? { ...user, ...updateData } : user
            ))
            setCurrentUser({ ...currentUser, ...updateData })
            
            setMessage("Modifications sauvegardées avec succès")
            setTimeout(() => setMessage(""), 3000)

        } catch (err) {
            setMessage("Erreur lors de la modification")
            setTimeout(() => setMessage(""), 3000)
            console.log(err)
        }
    }


    return (
        <div className="min-h-screen bg-gray-50 p-4 lg:p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Users management</h1>
                <p className="text-gray-600 text-sm lg:text-base">Manage and edit all the account of the site</p>
            </div>

            {/* Search and Stats */}
            <div className="mb-6 bg-white rounded-xl shadow-sm border border-gray-200 p-4 lg:p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="relative flex-1 max-w-md">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Search by name, role or email"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-medium">
                            {filteredUsers.length} user{filteredUsers.length > 1 ? 's' : ''}
                        </span>
                    </div>
                </div>
            </div>

            {/* Alert Messages */}
            {message && (
                <div className={`mb-6 p-4 rounded-lg border ${
                    message.includes('succès') || message.includes('sauvegardées') 
                        ? 'bg-green-50 border-green-200 text-green-800' 
                        : 'bg-red-50 border-red-200 text-red-800'
                }`}>
                    <div className="flex items-center">
                        <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {message}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Users List */}
                <div className="xl:col-span-2">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-4 lg:p-6 border-b border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-900">Users list</h2>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 lg:p-6">
                            {paginatedUsers.length === 0 ? (
                                <div className="col-span-full text-center py-12">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                    <h3 className="mt-2 text-sm font-medium text-gray-900">No user found</h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        {searchTerm ? "Try to modify your search" : "No user is registered"}
                                    </p>
                                </div>
                            ) : (
                                paginatedUsers.map((user) => (
                                    <div 
                                        key={user.id} 
                                        className={`bg-gray-50 border-2 rounded-lg p-4 transition-all duration-200 hover:shadow-md cursor-pointer ${
                                            currentUser?.id === user.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                        onClick={() => handleEdit(user.id)}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-gray-900 mb-1">{user.name}</h3>
                                                <p className="text-sm text-gray-600 mb-2">{user.email}</p>
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                    user.role === 'admin' ? 'bg-red-100 text-red-800' :
                                                    user.role === 'recrutor' ? 'bg-purple-100 text-purple-800' :
                                                    'bg-green-100 text-green-800'
                                                }`}>
                                                    {user.role === 'admin' ? 'Administrator' : 
                                                     user.role === 'recrutor' ? 'Company' : 'Applicant'}
                                                </span>
                                            </div>
                                        </div>
                                        
                                        <div className="mt-4 flex gap-2">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleEdit(user.id);
                                                }}
                                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-3 rounded-md transition-colors"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDelete(user.id);
                                                }}
                                                className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm font-medium py-2 px-3 rounded-md transition-colors"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
                                <div className="flex items-center justify-between">
                                    <div className="text-sm text-gray-700">
                                        Page <span className="font-medium">{page}</span> sur <span className="font-medium">{totalPages}</span>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => setPage(p => Math.max(1, p - 1))}
                                            disabled={page === 1}
                                            className="relative inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Before
                                        </button>
                                        <button
                                            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                            disabled={page === totalPages}
                                            className="relative inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Next
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* User Details Panel */}
                {currentUser && (
                    <div className="xl:col-span-1">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                            <div className="p-4 lg:p-6 border-b border-gray-200">
                                <h2 className="text-lg font-semibold text-gray-900">User details</h2>
                            </div>
                            
                            <div className="p-4 lg:p-6">
                                {/* User Info */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                                        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">{currentUser.name}</h3>
                                        <p className="text-sm text-gray-600">{currentUser.email}</p>
                                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                                            currentUser.role === 'admin' ? 'bg-red-100 text-red-800' :
                                            currentUser.role === 'recrutor' ? 'bg-purple-100 text-purple-800' :
                                            'bg-green-100 text-green-800'
                                        }`}>
                                            {currentUser.role === 'admin' ? 'Administrateur' : 
                                             currentUser.role === 'recrutor' ? 'Recruteur' : 'Candidat'}
                                        </span>
                                    </div>
                                </div>

                                {/* Edit Form */}
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">User name</label>
                                        <input
                                            type="text"
                                            value={newUser}
                                            onChange={(e) => setNewUser(e.target.value)}
                                            placeholder={currentUser.name}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Rôle</label>
                                        <select
                                            value={newRole}
                                            onChange={(e) => setNewRole(e.target.value)}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                            <option value="">Choose a role</option>
                                            <option value="applicant">Applicant</option>
                                            <option value="admin">Administrator</option>
                                        </select>
                                    </div>

                                    <button
                                        onClick={() => sendChange(currentUser.id)}
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-md transition-colors"
                                    >
                                        Save
                                    </button>
                                </div>

                                {/* Applications List */}
                                {currentUser.applications && currentUser.applications.length > 0 && (
                                    <div className="mt-6 pt-6 border-t border-gray-200">
                                        <h4 className="font-medium text-gray-900 mb-3">Applications ({currentUser.applications.length})</h4>
                                        <div className="space-y-2 max-h-60 overflow-y-auto">
                                            {currentUser.applications.map((application, index) => {
                                                const company = companies.find(c => c.id === application.job?.company_id);
                                                return (
                                                    <div key={index} className="bg-gray-50 rounded-lg p-3">
                                                        <div className="text-sm font-medium text-gray-900">{company?.name || 'No company found'}</div>
                                                        <div className="text-xs text-gray-600">{company?.location}</div>
                                                        {application.message && (
                                                            <div className="text-xs text-gray-500 mt-1 italic">"{application.message}"</div>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
export default ListUser;