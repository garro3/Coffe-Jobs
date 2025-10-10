import React, { useState } from "react";
import FormApply from "./FormApply";

const BigCard = ({ job }) => {
    // État pour gérer la visibilité du formulaire
    const [showForm, setShowForm] = useState(false);

    // Fonction pour afficher la FormApply quand on clique sur le bouton
    function OnClickButton() {
        setShowForm(true); // Met à jour l'état pour afficher le formulaire
    }

    return (
        <div>
            <div className="border rounded-lg border-zinc-200 p-4">
                {/* Intitulé */}
                <div className="">
                    <h1 className="text-4xl font-bold">{job?.title || "Intitulé du post"}</h1>
                    <h3 className="text-xl text-zinc-700">{job?.company?.name || "Nom de la boite"}</h3>
                    <div className="mt-2">
                        <h3>{job?.location || "Ville"}</h3>
                        <h3>{job?.type || "Temps plein / Partiel / ect..."}</h3>
                    </div>
                    <div className="mt-4">
                        {!showForm ? (
                            <button onClick={OnClickButton} className="bg-purple-500 px-4 py-2 rounded-xl text-white font-bold">
                                Apply now
                            </button>
                        ) : (
                            <button onClick={() => setShowForm(false)} className="bg-gray-500 px-4 py-2 rounded-xl text-white font-bold">
                                Cancel
                            </button>
                        )}
                    </div>
                    {/* Afficher le formulaire uniquement si showForm est vrai */}
                    {showForm && (
                        <div className="mt-4">
                            <FormApply jobId={job?.id} />
                        </div>
                    )}
                </div>

                {/* Description  */}
                <div className="mt-8">
                    <h1 className="text-3xl font-semibold">Description</h1>
                    <p className="w-[50%] mt-2">{job?.description || "Lorem Ipsum is simply dummy text of the printing and typesetting industry..."}</p>
                </div>

                {/* Salaire */}
                <div>
                    <h1 className="text-3xl font-semibold mt-6">Salaire</h1>
                    <h3>Estimation de salaire :</h3>
                    <div className="mt-2">
                        <p><span className="bg-zinc-300 text-zinc-800 p-2 rounded">{job?.salary_min || "1889"}€</span> - <span className="bg-zinc-300 text-zinc-800 p-2 rounded">{job?.salary_max || "2199"}€</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BigCard;