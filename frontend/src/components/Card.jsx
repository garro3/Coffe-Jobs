import axios from 'axios'
import { useEffect, useState } from 'react';
import { getAllCompanies, getAllJobs, getAllUsers, getCompanyById } from '../services/api';

const Card = ({ onShowBigCard }) => {
    const [infoJobs, setinfoJobs] = useState([]);
    const [infoApply, setInfoApply] = useState([]);
    const [infoUserID, setInfoUserID] = useState([]);
    const [infoCompanies, setInfoCompanies] = useState([]);

    function OnClickButton(job) {
        onShowBigCard(job);
    }

    useEffect(() => {
        const getJobs = async () => {
            const response = await axios.get('http://localhost:4000/api/jobs');
            setinfoJobs(response.data)
            console.log('ALL Jobs :', response.data);
            return response.data;
        }
        getJobs();

        const fetchData = async () => {
            try {
                const [users, applications, companies] = await Promise.all([
                    getAllUsers().catch(() => ({ data: null })), // Gérer le cas où l'utilisateur n'est pas connecté
                    getAllJobs(),
                    getAllCompanies(),
                ])
                setInfoUserID(users.data?.id)
                setInfoApply(applications.data || applications)
                setInfoCompanies(companies)
            } catch (error) {
                console.log("Erreur lors du chargement des données:", error);
                // Charger au minimum les jobs et companies même si l'utilisateur n'est pas connecté
                try {
                    const [applications, companies] = await Promise.all([
                        getAllJobs(),
                        getAllCompanies(),
                    ])
                    setInfoUserID(null)
                    setInfoApply(applications.data || applications)
                    setInfoCompanies(companies)
                } catch (err) {
                    console.log("Erreur critique:", err);
                }
            }
        }
        fetchData();


    }, [])
    const getInfoCompany = async (id) => {
        try {
            const response = await getCompanyById(id);
            console.log("data", response?.data)
            return response.data.partner
        } catch (err) {
            console.log(err)
        }
    }


    const getJobsNotApplied = () => {
        // Si l'utilisateur n'est pas connecté, afficher tous les jobs
        if (!infoUserID || !infoJobs.length) {
            console.log('Utilisateur non connecté ou pas de jobs - affichage de tous les jobs');
            return infoJobs;
        }
        
        // Si pas d'applications chargées, afficher tous les jobs
        if (!infoApply.length) {
            console.log('Pas d\'applications chargées - affichage de tous les jobs');
            return infoJobs;
        }
        
        // Utilisateur connecté : filtrer les jobs non postulés
        const appliedJobIds = infoApply
            .filter(application => application.user_id === infoUserID)
            .map(application => application.job_id);

        console.log('Jobs ID postulé par user :', appliedJobIds);

        const jobsNotApplied = infoJobs.filter(job => !appliedJobIds.includes(job.id));

        console.log('Jobs non postulés :', jobsNotApplied);
        return jobsNotApplied;
    };

    // liste des jobs filtrés
    const filteredJobs = getJobsNotApplied();
    console.log("FILTERED JOBS : ", filteredJobs)
    console.log("INFO COMPANIES : ", infoCompanies)

    const companyList = Array.isArray(infoCompanies) ? infoCompanies : [];

    const approvedCompanyIds = companyList
        .filter(c => c && (c.approved === undefined ? true : c.approved))
        .map(c => c.id);

    const filteredJobsApproved = filteredJobs.filter(job => approvedCompanyIds.includes(job.company_id));

    console.log(infoCompanies)

    return (
        <div className="bg-white rounded-xl shadow border border-zinc-100 overflow-hidden">
            <div className="p-4 border-b border-zinc-100 bg-gradient-to-r from-purple-50 to-blue-50">
                <h2 className="text-lg font-bold text-zinc-800">Available Positions</h2>
                <p className="text-sm text-zinc-600 mt-1">{filteredJobsApproved.length} jobs found</p>
            </div>

            <div className="space-y-3 overflow-y-auto max-h-[calc(100vh-250px)] p-4">
                {filteredJobsApproved.length === 0 ? (
                    <div className="text-center py-12">
                        <svg className="w-16 h-16 text-zinc-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-zinc-500 font-medium">No jobs available</p>
                        <p className="text-zinc-400 text-sm mt-1">Check back later for new opportunities</p>
                    </div>
                ) : (
                    filteredJobsApproved.map((item, key) => (
                        <div
                            className="bg-gradient-to-br from-white to-zinc-50 rounded-lg border border-zinc-200 p-4 hover:shadow-md hover:border-purple-200 transition-all duration-200 cursor-pointer"
                            key={key}
                            onClick={() => OnClickButton(item)}
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex-1 min-w-0">
                                    <div className='flex items-center gap-1'>

                                        <h3 className="text-base font-bold text-zinc-800 truncate">{item.title}</h3>

                                    </div>
                                    <div className='flex items-center gap-1'>
                                        <p className="text-sm text-purple-600 font-medium mt-1">
                                            {item.company ? item.company.name : "Company Unknown"}

                                        </p>
                                        {getInfoCompany(item.company.id) && (
                                            <div className="relative inline-flex items-center group">
                                                <svg class="w-5 h-5 text-yellow-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                                    <path fill-rule="evenodd" d="M12 2c-.791 0-1.55.314-2.11.874l-.893.893a.985.985 0 0 1-.696.288H7.04A2.984 2.984 0 0 0 4.055 7.04v1.262a.986.986 0 0 1-.288.696l-.893.893a2.984 2.984 0 0 0 0 4.22l.893.893a.985.985 0 0 1 .288.696v1.262a2.984 2.984 0 0 0 2.984 2.984h1.262c.261 0 .512.104.696.288l.893.893a2.984 2.984 0 0 0 4.22 0l.893-.893a.985.985 0 0 1 .696-.288h1.262a2.984 2.984 0 0 0 2.984-2.984V15.7c0-.261.104-.512.288-.696l.893-.893a2.984 2.984 0 0 0 0-4.22l-.893-.893a.985.985 0 0 1-.288-.696V7.04a2.984 2.984 0 0 0-2.984-2.984h-1.262a.985.985 0 0 1-.696-.288l-.893-.893A2.984 2.984 0 0 0 12 2Zm3.683 7.73a1 1 0 1 0-1.414-1.413l-4.253 4.253-1.277-1.277a1 1 0 0 0-1.415 1.414l1.985 1.984a1 1 0 0 0 1.414 0l4.96-4.96Z" clip-rule="evenodd" />
                                                </svg>



                                                {/* tooltip */}
                                                <div className="pointer-events-none absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-zinc-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap transition-opacity">
                                                    Partner
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {item.location && (
                                            <span className="inline-flex items-center text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">
                                                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                                {item.location}
                                            </span>
                                        )}
                                        {item.type && (
                                            <span className="inline-flex items-center text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full">
                                                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                {item.type}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-xs text-zinc-600 mt-2 line-clamp-2">{item.description}</p>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        OnClickButton(item);
                                    }}
                                    className="flex-shrink-0 bg-purple-500 hover:bg-purple-600 text-white px-3 py-2 rounded-lg text-xs font-semibold transition-colors duration-200"
                                >
                                    View
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Card;
