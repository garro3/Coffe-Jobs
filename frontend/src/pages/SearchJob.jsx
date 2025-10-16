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

        <>
            <div className="container mx-auto px-4">
                {/* <Searchbar /> */}
                <div className="p-4 mt-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="col-span-1 flex flex-col overflow-hidden">
                            <Card onShowBigCard={(job) => {
                                setSelectedJob(job);
                                setShowBigCard(true);
                            }} />

                        </div>
                        <div className="col-span-2">
                            <div className="sticky top-22">
                                {showBigCard ? <BigCard job={selectedJob} /> : (
                                    <div className="border rounded-lg border-zinc-200 p-4 flex items-center justify-center h-64 bg-white">
                                        <p className="text-zinc-500 text-lg">Cliquez sur "Learn more" pour voir les détails</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )

}
export default SearchJob;