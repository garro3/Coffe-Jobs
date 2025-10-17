import { getAllCompanies, getAllJobs } from "../services/api";
import { useEffect, useState } from "react";

const CompanyAll = () => {
    const [companies, setCompanies] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [error, setError] = useState(null);
    const [hiddenStates, setHiddenStates] = useState({});

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [companiesData, jobsData] = await Promise.all([
                    getAllCompanies(),
                    getAllJobs()
                ]);
                
                setCompanies(companiesData);
                setJobs(jobsData);
                
                // Initialise tous les états à true (détails cachés)
                const initialStates = {};
                companiesData.forEach(c => { initialStates[c.id] = true; });
                setHiddenStates(initialStates);
                
            } catch (error) {
                console.error("Erreur lors du chargement des données:", error);
                setError("Error loading data.");
            }
        };

        fetchData();
    }, []);

    if (error) {
        return <div className="text-red-500">{error}</div>;
    }

    // Fonction pour toggle l'affichage des détails d'une compagnie
    const toggleDetails = (id) => {
        setHiddenStates(prev => ({ ...prev, [id]: !prev[id] }));
    };

    // Filtrer les jobs par compagnie
    const getJobsByCompany = (companyId) => {
        return jobs.filter(job => job.company_id === companyId);
    };

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-8 sm:mb-12">
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 mt-4">All Companies</h1>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                    {companies.map(company => {
                        const companyJobs = getJobsByCompany(company.id);
                        
                        return (
                            <div key={company.id} className="bg-white border rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                                {/* Company Info Section */}
                                <div className="p-4 sm:p-6 bg-gradient-to-br from-purple-100 to-white text-black">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-lg sm:text-xl font-bold mb-2 truncate">{company.name}</h3>
                                            
                                            {company.location && (
                                                <div className="flex items-center text-black mb-2">
                                                    <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                    <span className="text-sm truncate">{company.location}</span>
                                                </div>
                                            )}
                                            
                                            {company.email && (
                                                <div className="flex items-center text-black mb-2">
                                                    <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                    </svg>
                                                    <span className="text-sm truncate">{company.email}</span>
                                                </div>
                                            )}
                                            
                                            {company.siret && (
                                                <div className="flex items-center text-black mb-2">
                                                    <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                    </svg>
                                                    <span className="text-sm truncate">SIRET: {company.siret}</span>
                                                </div>
                                            )}
                                        </div>
                                        
                                        {/* Company Logo */}
                                        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-lg flex items-center justify-center ml-4 flex-shrink-0">
                                            {company.profile_image ? (
                                                <img
                                                    src={company.profile_image}
                                                    alt={`${company.name} logo`}
                                                    className="w-full h-full object-contain rounded-lg"
                                                />
                                            ) : (
                                                <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 15l4-4 4 4" />
                                                </svg>
                                            )}
                                        </div>
                                    </div>
                                    
                                    {/* Company Description */}
                                    {company.description && (
                                        <p className="text-gray-700 text-sm mb-4 line-clamp-2">{company.description}</p>
                                    )}
                                    
                                    {/* Toggle Button */}
                                    <button 
                                        onClick={() => toggleDetails(company.id)}
                                        className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center"
                                    >
                                        <span>View Jobs ({companyJobs.length})</span>
                                        <svg 
                                            className={`w-4 h-4 ml-2 transform transition-transform duration-200 ${hiddenStates[company.id] ? 'rotate-0' : 'rotate-180'}`}
                                            fill="none" 
                                            stroke="currentColor" 
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                </div>

                                {/* Jobs Section - Hidden by default */}
                                <div hidden={hiddenStates[company.id]} className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-blue-50 border-t">
                                    <div className="flex items-center justify-between mb-4">
                                        <h4 className="font-bold text-gray-800 text-base sm:text-lg flex items-center">
                                            <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                            Available Positions
                                        </h4>
                                        {companyJobs.length > 0 && (
                                            <span className="text-xs sm:text-sm text-gray-500 bg-gray-200 px-2 py-1 rounded-full">
                                                {companyJobs.length} role{companyJobs.length !== 1 ? 's' : ''}
                                            </span>
                                        )}
                                    </div>
                                    
                                    {companyJobs.length > 0 ? (
                                        <div className="grid gap-3 sm:gap-4 max-h-80 overflow-y-auto">
                                            {companyJobs.map(job => (
                                                <div key={job.id} className="bg-white p-3 sm:p-4 rounded-xl border border-gray-200 hover:border-purple-300 hover:shadow-md transition-all duration-200">
                                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                                                        <div className="flex-1 min-w-0">
                                                            <h5 className="font-semibold text-gray-900 text-sm sm:text-base truncate">{job.title}</h5>
                                                            {job.created_at && (
                                                                <p className="text-xs text-gray-500 mt-1">
                                                                    Posted {new Date(job.created_at).toLocaleDateString()}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                    
                                                    {job.description && (
                                                        <p className="text-gray-600 text-xs sm:text-sm mb-3 line-clamp-2 leading-relaxed">{job.description}</p>
                                                    )}
                                                    
                                                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3">
                                                        {job.type && (
                                                            <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                                                                {job.type}
                                                            </span>
                                                        )}
                                                        {job.location && (
                                                            <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs font-medium flex items-center">
                                                                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                                </svg>
                                                                {job.location}
                                                            </span>
                                                        )}
                                                    </div>
                                                    
                                                    {(job.salary_min || job.salary_max) && (
                                                        <div className="flex items-center bg-gradient-to-r from-green-50 to-emerald-50 p-2 sm:p-3 rounded-lg border border-green-200">
                                                            <svg className="w-4 h-4 mr-2 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                            </svg>
                                                            <span className="font-bold text-green-700 text-sm sm:text-base">
                                                                {job.salary_min && job.salary_max 
                                                                    ? `€${job.salary_min} - €${job.salary_max}`
                                                                    : job.salary_min 
                                                                        ? `From €${job.salary_min}`
                                                                        : `Up to €${job.salary_max}`
                                                                }
                                                            </span>
                                                            <span className="text-green-600 text-xs ml-1">/month</span>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-8">
                                            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                            </div>
                                            <p className="text-gray-500 font-medium">No positions available</p>
                                            <p className="text-gray-400 text-sm mt-1">Check back later for opportunities</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default CompanyAll;