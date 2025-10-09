import React from "react";
import FormApply from "./FormApply";
const BigCard = () => {

    
    return (
        <div>
            <div className="border rounded-lg border-zinc-200 p-4">
                {/* Intitulé */}
                <div className="">
                    <h1 className="text-4xl font-bold">Intitulé du post</h1>
                    <h3 className="text-xl text-zinc-700">Nom de la boite</h3>
                    <div className="mt-2">
                        <h3>Ville</h3>
                        <h3>Temps plein / Partiel / ect...</h3>
                    </div>
                    <div className="mt-4">
                        <button className="bg-purple-500 px-4 py-2 rounded-xl text-white font-bold">Postuler maintenant</button>
                    </div>
                    <div>
                        < FormApply />
                    </div>
                </div>

                {/* Description  */}
                <div className="mt-8">
                    <h1 className="text-3xl font-semibold">Description</h1>
                    <p className="w-[50%] mt-2">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                </div>

                {/* Salaire */}
                <div>
                    <h1 className="text-3xl font-semibold mt-6">Salaire</h1>
                    <h3>Estimation de salaire :</h3>
                    <div className="mt-2">
                        <p><span className="bg-zinc-300 text-zinc-800 p-2 rounded">1889€</span> - <span className="bg-zinc-300 text-zinc-800 p-2 rounded">2199€</span></p>
                    </div>
                </div>
            </div>
        </div>
    )

}

export default BigCard;