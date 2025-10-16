// Page recherche d'emploi
import { useState } from "react";
import Searchbar from "../components/Searchbar";
import Card from "../components/Card";
import BigCard from "../components/BigCard";

const SearchJob = () => {
    // État pour contrôler l'affichage de la BigCard
    const [showBigCard, setShowBigCard] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);
    
    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-purple-100 via-zinc-50 to-blue-100 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-zinc-800 mb-2">Find Your Next Opportunity</h1>
                    <p className="text-zinc-600">Browse available positions and apply today</p>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Jobs List - Left Column */}
                    <div className="lg:col-span-1">
                        <Card onShowBigCard={(job) => {
                            setSelectedJob(job);
                            setShowBigCard(true);
                        }} />
                    </div>

                    {/* Job Details - Right Column */}
                    <div className="lg:col-span-2">
                        <div className="sticky top-4">
                            {showBigCard ? (
                                <BigCard job={selectedJob} />
                            ) : (
                                <div className="bg-white rounded-xl shadow border border-zinc-100 p-8 flex flex-col items-center justify-center min-h-[400px]">
                                    <svg className="w-20 h-20 text-zinc-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <p className="text-zinc-500 text-lg font-medium">Select a job to view details</p>
                                    <p className="text-zinc-400 text-sm mt-2">Click on "Learn more" to see job information</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SearchJob;