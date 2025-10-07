const Card = ({ onShowBigCard }) => {
// Liste d'exemples de descriptions
const description = "Rejoignez notre équipe en tant que développeur React pour concevoir et améliorer des applications web innovantes.";

// Fonction pour afficher la BigCard
function OnClickButton() {
    onShowBigCard();
}

return (
    <div className="bg-white rounded-xl shadow-md border-1 border-zinc-200 p-6 mb-4">
        <h2 className="text-xl">Titre</h2>
        <h3 className="text-zinc-600">Nom de la boite</h3>
        <p>{description}</p>
        <div className='flex justify-end'>
            <button onClick={OnClickButton} className="bg-purple-500 text-white px-4 py-2 rounded-xl font-bold mt-4">
                Learn more
            </button>
        </div>
    </div>
);
};

export default Card;
