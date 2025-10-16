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
        <div className="space-y-4 overflow-y-auto max-h-[500px]">
            {filteredJobs.map((item, key) => {
                return (
                    <div className="bg-white rounded-xl shadow-md border border-zinc-200 p-6" key={key}>
                        <h2 className="text-lg font-bold">{item.title}</h2>
                        <h3 className="text-zinc-600 text-sm">{item.company ? item.company.name : "Entreprise inconnue"}</h3>
                        <p className="text-sm text-gray-700 mt-2">{item.description}</p>
                        <div className='flex justify-end'>
                            <button onClick={() => OnClickButton(item)} className="bg-purple-500 text-white px-4 py-2 rounded-xl font-bold mt-4">
                                Learn more
                            </button>
                        </div>
                    </div>
                )
            })}

        </div>

    );
};

export default Card;
