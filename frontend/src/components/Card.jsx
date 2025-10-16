import axios from 'axios'
import { useEffect, useState } from 'react';

const Card = ({ onShowBigCard }) => {
    const [infoJobs, setinfoJobs] = useState([]);
    const [infoApply, setInfoApply] = useState([]);
    const [infoUserID, setInfoUserID] = useState([]);

    // Fonction pour afficher la BigCard avec les données du job
    function OnClickButton(job) {
        onShowBigCard(job); // Passe les données du job au parent
    }

    // Récupérer les jobs
    useEffect(() => {
        const getJobs = async () => {
            const response = await axios.get('http://localhost:4000/api/jobs');
            setinfoJobs(response.data)
            console.log('ALL Jobs :', response.data);
            return response.data;
        }
        getJobs();
    }, [])

    // Current User
    useEffect(() => {
        const getUser = async () => {
            const response = await axios.get(`http://localhost:4000/api/users/getInfos`);
            console.log('User info :', response.data);
            console.log('User ID info :', response.data.id);
            setInfoUserID(response.data.id);
        };
        getUser();
    }, []);

    // Récupérer les Applications
    useEffect(() => {
        const getApplications = async () => {
            const response = await axios.get(`http://localhost:4000/api/applications`);
            console.log('ALL Applications :', response.data);
            setInfoApply(response.data);
        };
        getApplications();
    }, []);

    // Fonction pour filtrer les jobs non postulés par l'utilisateur
    const getJobsNotApplied = () => {
        if (!infoUserID || !infoApply.length || !infoJobs.length) {
            return infoJobs;
        }
        // Récupérer les IDs des jobs auxquels l'utilisateur a postulé
        const appliedJobIds = infoApply
            .filter(application => application.user_id === infoUserID)
            .map(application => application.job_id);

        console.log('Jobs ID postulé par user :', appliedJobIds);

        // Filtrer les jobs pour ne garder que ceux non postulés
        const jobsNotApplied = infoJobs.filter(job => !appliedJobIds.includes(job.id));
        
        console.log('Jobs non postulés :', jobsNotApplied);
        return jobsNotApplied;
    };

    // liste des jobs filtrés
    const filteredJobs = getJobsNotApplied();



    return (
        <div className="bg-white rounded-xl shadow border border-zinc-100 overflow-hidden">
            <div className="p-4 border-b border-zinc-100 bg-gradient-to-r from-purple-50 to-blue-50">
                <h2 className="text-lg font-bold text-zinc-800">Available Positions</h2>
                <p className="text-sm text-zinc-600 mt-1">{filteredJobs.length} jobs found</p>
            </div>
            
            <div className="space-y-3 overflow-y-auto max-h-[calc(100vh-250px)] p-4">
                {filteredJobs.length === 0 ? (
                    <div className="text-center py-12">
                        <svg className="w-16 h-16 text-zinc-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-zinc-500 font-medium">No jobs available</p>
                        <p className="text-zinc-400 text-sm mt-1">Check back later for new opportunities</p>
                    </div>
                ) : (
                    filteredJobs.map((item, key) => (
                        <div 
                            className="bg-gradient-to-br from-white to-zinc-50 rounded-lg border border-zinc-200 p-4 hover:shadow-md hover:border-purple-200 transition-all duration-200 cursor-pointer" 
                            key={key}
                            onClick={() => OnClickButton(item)}
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-base font-bold text-zinc-800 truncate">{item.title}</h3>
                                    <p className="text-sm text-purple-600 font-medium mt-1">
                                        {item.company ? item.company.name : "Company Unknown"}
                                    </p>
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
