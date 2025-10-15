import { useEffect, useState } from "react";
import { getAllJobs, getCompanyById, getInfos } from "../../services/api";
import { Link } from "react-router-dom";

const CompanyMessage = () => {

    const [jobs, setJobs] = useState([]);
    const [company, setCompany] = useState([]);
    const [infosUser, setInfosUser] = useState([]);

    useEffect(() => {
        // récupérer les jobs
        const fetchData = async () => {
            const [jobsData, getInfo] = await Promise.all([
                getAllJobs(),
                getInfos(),
            ])

            const companyData = await getCompanyById(getInfo.data.id)
            setInfosUser(getInfo)
            setCompany(companyData)
            setJobs(jobsData);
        }
        fetchData();
    }, [])
    console.log(company)


    return (

        <div>
            <div className="grid grid-cols-3 gap-4 mt-8 px-4">
                {/* List jobs */}
                <div className="bg-white border border-zinc-200 shadow-lg p-4 rounded">
                    <h1 className="text-center font-bold text-xl">Jobs list</h1>
                    <div className="bg-zinc-200 h-0.5 rounded my-4"></div>
                    {/* card */}

                    {Array.isArray(company.jobs) && company.jobs.length === 0 ?
                        (
                            <div className="text-center text-zinc-600">
                                You don't have posted a job yet. <br />
                                Go to <span className="text-blue-400"><Link to="">Jobs</Link></span> and add some job!
                            </div>
                        )
                        :
                        (

                            <div className="border border-zinc-400 rounded p-2">

                                <div className="flex justify-between">
                                    <h1 className="font-bold text-xl">nom du post</h1>
                                    <div className="bg-yellow-500 text-zinc-50 border border-yellow-200 rounded-lg px-2 flex items-center">best one</div>
                                </div>

                                <h2>nombre de candidature</h2>
                                <h3 className="mt-2 text-zinc-700">description shortsss</h3>
                                <p className="mt-4 text-sm text-zinc-500">Tip: you can edit this job in your jobs section!</p>
                            </div>
                        )}
                </div>

                {/* List applications */}
                <div className="bg-white border border-zinc-200 shadow-lg p-4 rounded">
                    <h1 className="text-center font-bold text-xl">Application list</h1>
                    <div className="bg-zinc-200 h-0.5 rounded my-4"></div>
                    {Array.isArray(company.jobs) && company.jobs.length === 0 || undefined ? (
                        <div className="text-center text-zinc-600">
                            When you add some jobs, then applications <br />
                            will be displayed here.
                        </div>
                    )
                        :
                        (

                            <div className="border border-zinc-400 rounded p-2">
                                <div className="flex justify-between">
                                    <h1 className="font-bold text-xl">nom prénom du postulant</h1>
                                    <div>img user</div>
                                </div>

                                <h2>localisation</h2>
                                <h3 className="mt-2 text-zinc-700">description short</h3>
                                <div className="flex justify-end">
                                    <button className="bg-blue-500 px-2 py-1 text-white font-semibold rounded mt-2">More information</button>
                                </div>
                            </div>
                        )}
                </div>

                {/* Info user choosen */}
                <div className="bg-white border border-zinc-200 shadow-lg p-4 rounded">
                    <h1 className="text-center font-bold text-xl">More information</h1>
                    <div className="bg-zinc-200 h-0.5 rounded my-4"></div>
                </div>

            </div>
        </div>
    )
};

export default CompanyMessage;