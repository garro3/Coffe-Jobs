import axios from "axios";
import { useEffect } from "react";
import { useState } from "react"

const AdminApprobation = () => {

    const [compagnies, setCompagnies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    useEffect(() => {
        const getAllCompany = async () => {
            setIsLoading(true);
            try {
                const response = await axios.get("http://localhost:4000/api/compagnies")
                setCompagnies(response.data);
            } catch (err) {
                console.log(err)
                setMessage("Error loading companies");
                setTimeout(() => setMessage(""), 3000);
            } finally {
                setIsLoading(false);
            }
        }
        getAllCompany()
    }, [])

    const handleUpdate = async (id, approveState) => {
        if (!window.confirm(`Are you sure you want to ${approveState ? 'approve' : 'unapprove'} this company?`)) {
            return;
        }
        try{
            await axios.put(`http://localhost:4000/api/compagnies/${id}`, {
                approved: approveState,
            })
            
            // Update local state
            setCompagnies(compagnies.map(company => 
                company.id === id ? { ...company, approved: approveState } : company
            ));
            
            setMessage(`Company ${approveState ? 'approved' : 'unapproved'} successfully`);
            setTimeout(() => setMessage(""), 3000);
        }catch(err){
            console.log(err)
            setMessage("Error updating company status");
            setTimeout(() => setMessage(""), 3000);
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this company? This action cannot be undone.')) {
            return;
        }
        try{
            await axios.delete(`http://localhost:4000/api/compagnies/${id}`)
            
            // Update local state
            setCompagnies(compagnies.filter(company => company.id !== id));
            
            setMessage("Company deleted successfully");
            setTimeout(() => setMessage(""), 3000);
        }catch(err){
            console.log(err)
            setMessage("Error deleting company");
            setTimeout(() => setMessage(""), 3000);
        }
    }

    // Filter companies based on search term
    const filteredCompanies = compagnies.filter(company => 
        company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const pendingCompanies = filteredCompanies.filter(company => !company.approved);
    const approvedCompanies = filteredCompanies.filter(company => company.approved);

    return (
        <div className="min-h-screen bg-gray-50 p-4 lg:p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Company Approval</h1>
                <p className="text-gray-600 text-sm lg:text-base">Review and approve company registration requests</p>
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
                            placeholder="Search by company name, location, or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                        <span className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full font-medium">
                            {pendingCompanies.length} pending
                        </span>
                        <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full font-medium">
                            {approvedCompanies.length} approved
                        </span>
                    </div>
                </div>
            </div>

            {/* Alert Messages */}
            {message && (
                <div className={`mb-6 p-4 rounded-lg border ${
                    message.includes('successfully') 
                        ? 'bg-green-50 border-green-200 text-green-800' 
                        : 'bg-red-50 border-red-200 text-red-800'
                }`}>
                    <div className="flex items-center">
                        <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            {message.includes('successfully') ? (
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            ) : (
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            )}
                        </svg>
                        {message}
                    </div>
                </div>
            )}

            {/* Loading State */}
            {isLoading ? (
                <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <span className="ml-3 text-gray-600">Loading companies...</span>
                </div>
            ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    {/* Pending Approval Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-4 lg:p-6 border-b border-gray-200 bg-orange-50">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                                        <svg className="w-5 h-5 mr-2 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Pending Approval
                                    </h2>
                                    <p className="text-sm text-gray-600 mt-1">Companies waiting for approval</p>
                                </div>
                                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                                    {pendingCompanies.length}
                                </span>
                            </div>
                        </div>
                        
                        <div className="p-4 lg:p-6 max-h-96 overflow-y-auto">
                            {pendingCompanies.length === 0 ? (
                                <div className="text-center py-8">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <h3 className="mt-2 text-sm font-medium text-gray-900">No pending approvals</h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        {searchTerm ? "No companies match your search" : "All companies have been reviewed"}
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {pendingCompanies.map((company) => (
                                        <div key={company.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                            <div className="flex items-start justify-between mb-3">
                                                <div className="flex-1">
                                                    <h3 className="font-semibold text-gray-900 text-lg">{company.name}</h3>
                                                    <p className="text-sm text-gray-600">{company.location}</p>
                                                </div>
                                                <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-medium">
                                                    Pending
                                                </span>
                                            </div>
                                            
                                            <div className="space-y-2 mb-4">
                                                <div className="text-sm">
                                                    <span className="font-medium text-gray-700">SIRET:</span>
                                                    <span className="ml-2 text-gray-600">{company.siret || "Not provided"}</span>
                                                </div>
                                                <div className="text-sm">
                                                    <span className="font-medium text-gray-700">Email:</span>
                                                    <span className="ml-2 text-gray-600">{company.email || "Not provided"}</span>
                                                </div>
                                                <div className="text-sm">
                                                    <span className="font-medium text-gray-700">Description:</span>
                                                    <p className="mt-1 text-gray-600 text-xs bg-gray-50 p-2 rounded">
                                                        {company.description || "No description provided"}
                                                    </p>
                                                </div>
                                            </div>
                                            
                                            <div className="flex flex-col sm:flex-row gap-2 pt-3 border-t border-gray-100">
                                                <button
                                                    onClick={() => handleUpdate(company.id, true)}
                                                    className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-3 rounded-md transition-colors flex items-center justify-center"
                                                >
                                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(company.id)}
                                                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-3 rounded-md transition-colors flex items-center justify-center"
                                                >
                                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                    Reject
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Approved Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-4 lg:p-6 border-b border-gray-200 bg-green-50">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                                        <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Approved Companies
                                    </h2>
                                    <p className="text-sm text-gray-600 mt-1">Companies that have been approved</p>
                                </div>
                                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                                    {approvedCompanies.length}
                                </span>
                            </div>
                        </div>
                        
                        <div className="p-4 lg:p-6 max-h-96 overflow-y-auto">
                            {approvedCompanies.length === 0 ? (
                                <div className="text-center py-8">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                    <h3 className="mt-2 text-sm font-medium text-gray-900">No approved companies</h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        {searchTerm ? "No companies match your search" : "No companies have been approved yet"}
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {approvedCompanies.map((company) => (
                                        <div key={company.id} className="border border-green-200 bg-green-50 rounded-lg p-4 hover:shadow-md transition-shadow">
                                            <div className="flex items-start justify-between mb-3">
                                                <div className="flex-1">
                                                    <h3 className="font-semibold text-gray-900 text-lg">{company.name}</h3>
                                                    <p className="text-sm text-gray-600">{company.location}</p>
                                                </div>
                                                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                                                    Approved
                                                </span>
                                            </div>
                                            
                                            <div className="space-y-2 mb-4">
                                                <div className="text-sm">
                                                    <span className="font-medium text-gray-700">SIRET:</span>
                                                    <span className="ml-2 text-gray-600">{company.siret || "Not provided"}</span>
                                                </div>
                                                <div className="text-sm">
                                                    <span className="font-medium text-gray-700">Email:</span>
                                                    <span className="ml-2 text-gray-600">{company.email || "Not provided"}</span>
                                                </div>
                                                <div className="text-sm">
                                                    <span className="font-medium text-gray-700">Description:</span>
                                                    <p className="mt-1 text-gray-600 text-xs bg-white p-2 rounded">
                                                        {company.description || "No description provided"}
                                                    </p>
                                                </div>
                                            </div>
                                            
                                            <div className="flex gap-2 pt-3 border-t border-green-200">
                                                <button
                                                    onClick={() => handleUpdate(company.id, false)}
                                                    className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-3 rounded-md transition-colors flex items-center justify-center"
                                                >
                                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                                    </svg>
                                                    Revoke Approval
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AdminApprobation;