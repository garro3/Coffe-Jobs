import axios from "axios";
import { useEffect, useState } from "react";

const ListCompanies = () => {
    const [companies, setCompanies] = useState([]);
    const [currentCompany, setCurrentCompany] = useState(null);
    const [newName, setNewName] = useState("");
    const [message, setMessage] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    const [isPartner, setIsPartner] = useState(false);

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

    // Sync the partner toggle when a company is loaded for editing
    useEffect(() => {
        if (currentCompany) {
            // assume backend may provide a `partner` boolean; fallback to false
            setIsPartner(Boolean(currentCompany.partner));
        }
    }, [currentCompany]);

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
                    partner: isPartner || false,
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
                            {filteredCompanies.length} compan{filteredCompanies.length > 1 ? 'ies' : 'y'}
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
                                    <div className="">
                                        <h3 className="font-semibold text-gray-900">{currentCompany.name}</h3>
                                        <p className="text-sm text-gray-600">{currentCompany.location}</p>
                                        <div className="flex gap-2 items-center">
                                            <div>

                                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mt-1 bg-purple-100 text-purple-800">
                                                    Entreprise
                                                </span>
                                            </div>
                                            {isPartner && (
                                                <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                                                    <div className="flex items-center justify-center gap-1">
                                                        <svg class="w-4 h-4 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                                            <path fill-rule="evenodd" d="M12 2c-.791 0-1.55.314-2.11.874l-.893.893a.985.985 0 0 1-.696.288H7.04A2.984 2.984 0 0 0 4.055 7.04v1.262a.986.986 0 0 1-.288.696l-.893.893a2.984 2.984 0 0 0 0 4.22l.893.893a.985.985 0 0 1 .288.696v1.262a2.984 2.984 0 0 0 2.984 2.984h1.262c.261 0 .512.104.696.288l.893.893a2.984 2.984 0 0 0 4.22 0l.893-.893a.985.985 0 0 1 .696-.288h1.262a2.984 2.984 0 0 0 2.984-2.984V15.7c0-.261.104-.512.288-.696l.893-.893a2.984 2.984 0 0 0 0-4.22l-.893-.893a.985.985 0 0 1-.288-.696V7.04a2.984 2.984 0 0 0-2.984-2.984h-1.262a.985.985 0 0 1-.696-.288l-.893-.893A2.984 2.984 0 0 0 12 2Zm3.683 7.73a1 1 0 1 0-1.414-1.413l-4.253 4.253-1.277-1.277a1 1 0 0 0-1.415 1.414l1.985 1.984a1 1 0 0 0 1.414 0l4.96-4.96Z" clip-rule="evenodd" />
                                                        </svg>

                                                        <p className="text-center">Partner</p>
                                                    </div>
                                                </div>

                                            )}
                                        </div>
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
                                    <div className={`${currentCompany.approved ? "flex gap-4" : "flex flex-col gap-2"}`}>
                                        <span className="text-sm font-medium text-gray-700">Company Partner</span>
                                        {currentCompany.approved ? (
                                            <button
                                                type="button"
                                                role="switch"
                                                aria-checked={isPartner}
                                                onClick={() => setIsPartner(p => !p)}
                                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${isPartner ? 'bg-yellow-400' : 'bg-gray-200'}`}
                                            >
                                                <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${isPartner ? 'translate-x-5' : 'translate-x-1'}`} />
                                            </button>
                                        ) : (
                                            <p className="text-red-600 text-xs">You must approve this enterprise if you want to make her partner.</p>
                                        )}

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
        </div >
    )

}
export default ListCompanies;