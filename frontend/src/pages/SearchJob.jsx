// Page recherche d'emploi
import { useState } from "react";
import Navbar from "../components/Navbar";
import Searchbar from "../components/Searchbar";
import Card from "../components/Card";
import BigCard from "../components/BigCard";

const SearchJob = () => {
    // État pour contrôler l'affichage de la BigCard
    const [showBigCard, setShowBigCard] = useState(false);
    return (

        <>
            <div>
                <Searchbar />
                <div className="p-4 mx-[8%] mt-6">
                    <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-1 flex flex-col">
                            <Card onShowBigCard={() => setShowBigCard(true)} />

                        </div>
                        <div className="col-span-2">
                            {showBigCard ? <BigCard /> : (
                                <div className="border rounded-lg border-zinc-200 p-4 flex items-center justify-center h-64">
                                    <p className="text-zinc-500 text-lg">Cliquez sur "Learn more" pour voir les détails</p>
                                </div>
                            )}
                        </div>
                    </div>

                </div>

            </div>
        </>
    )

}
export default SearchJob;