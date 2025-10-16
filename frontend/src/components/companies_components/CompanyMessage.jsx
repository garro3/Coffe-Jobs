import { useEffect, useState } from "react";
import { getAllApplications, getCompanyById, getInfos } from "../../services/api";
import { Link } from "react-router-dom";

const CompanyMessage = () => {

    const [company, setCompany] = useState([]);
    const [applications, setApplications] = useState([])
    const [jobChoosen, setJobChoosen] = useState(0);
    const [userChoosen, setUserChoosen] = useState({});

    useEffect(() => {
        // récupérer les jobs
        const fetchData = async () => {
            const [getInfo, applicationsData] = await Promise.all([
                getInfos(),
                getAllApplications(),
            ])

            const companyData = await getCompanyById(getInfo.data.id)
            setCompany(companyData)
            setApplications(applicationsData)
        }
        fetchData();
    }, [])

    const jobCompany = company.jobs ? company.jobs : [];

    // filtrage des applications voulue
    const applicationsFilter = () => {
        const applicationsFiltered = applications.filter((application) => application.job.company_id === company.id);
        return applicationsFiltered;
    }

    const applicationsOfJobs = applicationsFilter();
    const applicationsChoosen = applicationsOfJobs.filter((job) => job.job_id === jobChoosen);


    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-purple-100 via-zinc-50 to-blue-100 py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className={`grid grid-cols-1 ${Object.keys(userChoosen).length > 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'} gap-6 transition-all`}>
                    {/* List jobs */}
                    <div className="bg-white rounded-xl shadow border border-zinc-100 p-6">
                        <h1 className="text-center font-bold text-xl text-zinc-800 mb-4">Jobs List</h1>
                        <div className="bg-zinc-200 h-0.5 rounded mb-4"></div>
                        
                        {Array.isArray(company.jobs) && company.jobs.length === 0 ? (
                            <div className="text-center text-zinc-500 text-sm">
                                You don't have posted a job yet. <br />
                                Go to <span className="text-purple-600 font-medium"><Link to="">Jobs</Link></span> and add some job!
                            </div>
                        ) : (
                            <div className="space-y-3 max-h-96 overflow-y-auto">
                                {jobCompany.map((item, key) => {
                                    console.log("jobCOmpany", jobCompany.length)
                                    return (
                                        <div 
                                            className={`border ${jobChoosen === item.id ? 'border-purple-500 bg-purple-50' : 'border-zinc-200'} rounded-lg p-4 cursor-pointer hover:shadow-md transition`} 
                                            key={key} 
                                            onClick={() => setJobChoosen(item.id)}
                                        >
                                            <div className="flex justify-between items-start mb-2">
                                                <h1 className="font-bold text-lg text-zinc-800">{item?.title}</h1>
                                            </div>
                                            <h2 className="text-sm text-zinc-500 mb-2">{jobCompany?.length} application(s)</h2>
                                            <h3 className="text-sm text-zinc-600 line-clamp-2">{item?.description}</h3>
                                            <p className="mt-3 text-xs text-zinc-400 italic">Tip: you can edit this job in your jobs section!</p>
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                    </div>

                    {/* List applications */}
                    <div className="bg-white rounded-xl shadow border border-zinc-100 p-6">
                        <h1 className="text-center font-bold text-xl text-zinc-800 mb-4">Applications</h1>
                        <div className="bg-zinc-200 h-0.5 rounded mb-4"></div>
                        
                        {Array.isArray(company.jobs) && company.jobs.length === 0 || undefined ? (
                            <div className="text-center text-zinc-500 text-sm">
                                When you add some jobs, then applications <br />
                                will be displayed here.
                            </div>
                        ) : (
                            <div className="space-y-3 max-h-96 overflow-y-auto">
                                {applicationsChoosen.map((item, key) => {
                                    console.log(item)
                                    return (
                                        <div className="border border-zinc-200 rounded-lg p-4 hover:shadow-md transition" key={key}>
                                            <div className="flex justify-between items-start mb-2">
                                                <h1 className="font-bold text-base text-zinc-800">{item.user.name}</h1>
                                                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-sm">
                                                    {item.user.name[0].toUpperCase()}
                                                </div>
                                            </div>
                                            <h2 className="text-sm text-zinc-500 mb-2">{item.user.location || "Location not specified"}</h2>
                                            <h3 className="text-sm text-zinc-600 line-clamp-2">{item.message}</h3>
                                            <div className="flex justify-end mt-3">
                                                <button 
                                                    className="bg-purple-600 px-3 py-1 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition" 
                                                    onClick={() => {
                                                        setUserChoosen(item.user)
                                                        console.log("userChoosen", userChoosen.length)
                                                    }}
                                                >
                                                    More info
                                                </button>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                    </div>

                    {/* Info user choosen - Only show when userChoosen is set */}
                    {Object.keys(userChoosen).length > 0 && (
                        <div className="bg-white rounded-xl shadow border border-zinc-100 p-6 relative">
                            <button
                                onClick={() => setUserChoosen({})}
                                className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 transition"
                                aria-label="Close"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                            <h1 className="text-center font-bold text-xl text-zinc-800 mb-4">Candidate Details</h1>
                            <div className="bg-zinc-200 h-0.5 rounded mb-4"></div>
                            
                            <div className="border border-zinc-200 rounded-lg p-4 bg-gradient-to-br from-purple-50 to-white">
                                <div className="flex justify-between items-start mb-4">
                                    <h1 className="font-bold text-lg text-zinc-800">{userChoosen?.name}</h1>
                                    <div className="w-12 h-12 rounded-full bg-purple-200 flex items-center justify-center text-purple-700 font-bold text-lg">
                                        {userChoosen?.name[0].toUpperCase()}
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div>
                                        <h3 className="text-xs font-semibold text-zinc-500 uppercase mb-1">Role</h3>
                                        <p className="text-sm text-zinc-800">{userChoosen?.role}</p>
                                    </div>
                                    <div>
                                        <h3 className="text-xs font-semibold text-zinc-500 uppercase mb-1">Phone</h3>
                                        <p className="text-sm text-zinc-800">+33{userChoosen?.num}</p>
                                    </div>
                                    <div>
                                        <h3 className="text-xs font-semibold text-zinc-500 uppercase mb-1">Email</h3>
                                        <p className="text-sm text-zinc-800">{userChoosen?.email}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
};

export default CompanyMessage;