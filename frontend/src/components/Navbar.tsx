
// Fonction principale de la nav, tout mettre à l'intérieur
// ça c'est une fonction fléchée, c'est la même chose
// que faire : function Nabar(){}
const Navbar = () => {
    // Ici mettez toute votre logique JS
    // Petit exemple :
    // (et regardez le lien 4 dans la navbar)
    const LIEN_4 = "Lien 4";

    return(
        // Dans votre return, mettez votre code HTML
        // ATTENTION: tout doit être dans une div principale
        // vous pouvez mettre d'autres DIV
        <div className="bg-zinc-900 p-4">
            <nav className="text-zinc-50">
                <ul className="flex gap-6">
                    <li><a href="">Lien 1</a></li>
                    <li><a href="">Lien 2</a></li>
                    <li><a href="">Lien 3</a></li>
                    <li><a href="">{LIEN_4}</a></li>
                </ul>
            </nav>
            
        </div>
    )
}

// Ici j'exporte ma fonction juste au dessus
// pour qu'elle soit accessible partout dans mes fichiers
// (donc réutilisable)
// Faites le à chaque fois
export default Navbar;