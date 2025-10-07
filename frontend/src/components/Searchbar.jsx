
// Fonction principale de la nav, tout mettre à l'intérieur
// ça c'est une fonction fléchée, c'est la même chose
// que faire : function Nabar(){}
const Searchbar = () => {
    // Ici mettez toute votre logique JS
    // Petit exemple :
    // (et regardez le lien 4 dans la navbar)

return (
    // Conteneur principal
    <div className="flex justify-center items-center bg-zinc-10 mt-10">
        {/* Barre de recherche principale */}
        <div className="flex items-center bg-white border border-zinc-300 shadow-md gap-4 w-[800px] p-4 ">
            
            {/* Première barre */}
            <input
                type="text"
                placeholder="Search for a job"
                className="flex-1 bg-zinc-100 border border-zinc-300 px-4 py-2 outline-none text-zinc-700 placeholder-zinc-500 "
            />

            {/* Deuxième barre */}
            <input
                type="text"
                placeholder="Search by company"
                className="flex-1 bg-zinc-100 border border-zinc-300 px-4 py-2 outline-none text-zinc-700 placeholder-zinc-500 "
            />

            {/* Bouton */}
            <button className="bg-purple-500 hover:bg-purple-700 text-white font-semibold px-6 py-2 ">
                Rechercher
            </button>
        </div>
    </div>
)


}

// Ici j'exporte ma fonction juste au dessus
// pour qu'elle soit accessible partout dans mes fichiers
// (donc réutilisable)
// Faites le à chaque fois
export default Searchbar;