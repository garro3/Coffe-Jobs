import axios from "axios";
import { useEffect, useState } from "react";

const ListCompanies = () => {
    const [companies, setCompanies] = useState([]);
    const [currentCompany, setCurrentCompany] = useState(null);
    const [newName, setNewName] = useState("");
    const [message, setMessage] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    const [page, setPage] = useState(1);
    const perPage = 6;

    // Filter companies based on search term
    const filteredCompanies = companies.filter(company =>
        company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.max(1, Math.ceil(filteredCompanies.length / perPage));
    const paginatedCompanies = filteredCompanies.slice((page - 1) * perPage, page * perPage);

    useEffect(() => {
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

    const handleDelete = async (company) => {
        if (!window.confirm(`Are you sure you want to delete the company "${company.name}"?`)) {
            return;
        }
        try {
            await axios.delete(`http://localhost:4000/api/compagnies/${company.id}`)
            setCompanies(companies.filter(c => c.id !== company.id))
            setMessage("Company deleted successfully")
            setTimeout(() => setMessage(""), 3000)
        } catch (err) {
            console.log(err)
            setMessage("Error deleting company")
            setTimeout(() => setMessage(""), 3000)
        }
    }

    const handleEdit = async (id) => {
        try {
            const response = await axios.get(`http://localhost:4000/api/compagnies/${id}`)
            setCurrentCompany(response.data)
        } catch (err) {
            console.log(err)
        }
    }

    const sendChange = async (id) => {
        if (newName === "") {
            setMessage("Veuillez remplir le nom de l'entreprise")
            setTimeout(() => setMessage(""), 3000)
            return;
        }

        try {
            await axios({
                method: "put",
                url: `http://localhost:4000/api/compagnies/${id}`,
                data: {
                    name: newName,
                }
            })

            setCompanies(companies.map(company =>
                company.id === id ? { ...company, name: newName } : company
            ))
            setCurrentCompany({ ...currentCompany, name: newName })

            setMessage("Changes saved successfully")
            setTimeout(() => setMessage(""), 3000)

        } catch (err) {
            setMessage("Error updating company")
            setTimeout(() => setMessage(""), 3000)
            console.log(err)
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 lg:p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Gestion des Entreprises</h1>
                <p className="text-gray-600 text-sm lg:text-base">Administrez et modifiez les comptes entreprises de la plateforme</p>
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
                            placeholder="Rechercher par nom, localisation ou description..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full font-medium">
                            {filteredCompanies.length} entreprise{filteredCompanies.length > 1 ? 's' : ''}
                        </span>
                    </div>
                </div>
            </div>

            {/* Alert Messages */}
            {message && (
                <div className={`mb-6 p-4 rounded-lg border ${message.includes('successfully')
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
                {/* Companies List */}
                <div className="xl:col-span-2">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-4 lg:p-6 border-b border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-900">Liste des Entreprises</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 lg:p-6">
                            {paginatedCompanies.length === 0 ? (
                                <div className="col-span-full text-center py-12">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                    <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune entreprise trouvée</h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        {searchTerm ? "Try modifying your search" : "No companies registered yet"}
                                    </p>
                                </div>
                            ) : (
                                paginatedCompanies.map((company) => (
                                    <div
                                        key={company.id}
                                        className={`bg-gray-50 border-2 rounded-lg p-4 transition-all duration-200 hover:shadow-md cursor-pointer ${currentCompany?.id === company.id ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                        onClick={() => handleEdit(company.id)}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-gray-900 mb-1">{company.name}</h3>
                                                <p className="text-sm text-gray-600 mb-1">{company.location}</p>
                                                <p className="text-xs text-gray-500 mb-3 line-clamp-2">{company.description}</p>
                                                <div className="flex items-center gap-2">
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                                        Entreprise
                                                    </span>
                                                    {company.jobs && (
                                                        <span className="text-xs text-gray-500">
                                                            {company.jobs.length} offre{company.jobs.length > 1 ? 's' : ''}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex gap-2">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleEdit(company.id);
                                                }}
                                                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium py-2 px-3 rounded-md transition-colors"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDelete(company);
                                                }}
                                                className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm font-medium py-2 px-3 rounded-md transition-colors"
                                            >
                                                Supprimer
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
                                            Précédent
                                        </button>
                                        <button
                                            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                            disabled={page === totalPages}
                                            className="relative inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Suivant
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Company Details Panel */}
                {currentCompany && (
                    <div className="xl:col-span-1">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                            <div className="p-4 lg:p-6 border-b border-gray-200">
                                <h2 className="text-lg font-semibold text-gray-900">Détails de l'entreprise</h2>
                            </div>

                            <div className="p-4 lg:p-6">
                                {/* Company Info */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center">
                                        <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">{currentCompany.name}</h3>
                                        <p className="text-sm text-gray-600">{currentCompany.location}</p>
                                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mt-1 bg-purple-100 text-purple-800">
                                            Entreprise
                                        </span>
                                    </div>
                                </div>

                                {/* Description */}
                                {currentCompany.description && (
                                    <div className="mb-6">
                                        <h4 className="font-medium text-gray-900 mb-2">Description</h4>
                                        <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                                            {currentCompany.description}
                                        </p>
                                    </div>
                                )}

                                {/* Edit Form */}
                                <div className="space-y-4 mb-6">
                                    <div className="">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Nom de l'entreprise</label>
                                        <input
                                            type="text"
                                            value={newName}
                                            onChange={(e) => setNewName(e.target.value)}
                                            placeholder={currentCompany.name}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        />
                                    </div>
                                    <div class="flex gap-10">
                                        <div class="inline-flex items-center">
                                            <label class="relative flex items-center cursor-pointer" for="html">
                                                <input name="framework" type="radio" class="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-300 checked:border-slate-400 transition-all" id="html" />
                                                    <span class="absolute bg-slate-800 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                                    </span>
                                            </label>
                                            <label class="ml-2 text-slate-600 cursor-pointer text-sm" for="html">HTML</label>
                                        </div>

                                        <div class="inline-flex items-center">
                                            <label class="relative flex items-center cursor-pointer" for="react">
                                                <input name="framework" type="radio" class="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-300 checked:border-slate-400 transition-all" id="react" checked="" />
                                                    <span class="absolute bg-slate-800 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                                    </span>
                                            </label>
                                            <label class="ml-2 text-slate-600 cursor-pointer text-sm" for="react">React</label>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => sendChange(currentCompany.id)}
                                        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2.5 px-4 rounded-md transition-colors"
                                    >
                                        Sauvegarder les modifications
                                    </button>
                                </div>

                                {/* Jobs List */}
                                {currentCompany.jobs && currentCompany.jobs.length > 0 && (
                                    <div className="pt-6 border-t border-gray-200">
                                        <h4 className="font-medium text-gray-900 mb-3">Offres d'emploi ({currentCompany.jobs.length})</h4>
                                        <div className="space-y-2 max-h-60 overflow-y-auto">
                                            {currentCompany.jobs.map((job, index) => (
                                                <div key={index} className="bg-gray-50 rounded-lg p-3">
                                                    <div className="text-sm font-medium text-gray-900">{job.title}</div>
                                                    <div className="text-xs text-gray-600 mb-1">{job.description}</div>
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-xs text-gray-500">Salaire: {job.salary}€</span>
                                                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                                                            Active
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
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
export default ListCompanies;