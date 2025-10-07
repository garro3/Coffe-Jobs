
// Fonction principale de la nav, tout mettre à l'intérieur
// ça c'est une fonction fléchée, c'est la même chose
// que faire : function Nabar(){}
const Navbar = () => {
    // Ici mettez toute votre logique JS
    // Petit exemple :
    // (et regardez le lien 4 dans la navbar)

    return (
        // Dans votre return, mettez votre code HTML
        // ATTENTION: tout doit être dans une div principale
        // vous pouvez mettre d'autres DIV

        <div className="bg-zinc-200 p-10">
            <nav className="text-zinc-900 flex items-center justify-between">
                {/* Logo + liens principaux */}
                <div className="flex items-center font-black gap-x-12 text-5xl">
                    <p>
                        <span className="text-purple-600 text-7xl">C</span>offeeJob
                    </p>
                    <ul className="flex gap-x-[20px] font-bold text-xl">
                        <li><a href="" className="hover:underline">Home</a></li>
                        <li><a href="" className="hover:underline">Annonce</a></li>
                        <li><a href="" className="hover:underline">Entreprise</a></li>
                    </ul>
                </div>

                {/* Connexion + bouton */}
                <div className="flex items-center gap-x-4">
                    <a href="" className="font-bold text-xl hover:underline">Connexion</a>
                    <button className="bg-purple-500 hover:bg-purple-700 text-white font-semibold px-6 py-2 rounded">
                        S'inscrire
                    </button>
                </div>
            </nav>
        </div>
)}
// Ici j'exporte ma fonction juste au dessus
// pour qu'elle soit accessible partout dans mes fichiers
// (donc réutilisable)
// Faites le à chaque fois
export default Navbar;