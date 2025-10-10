import axios from 'axios'
import { useEffect, useState } from 'react';

const Card = ({ onShowBigCard }) => {
    const [infos, setInfos] = useState([]);
    // Liste d'exemples de descriptions

    // Fonction pour afficher la BigCard avec les données du job
    function OnClickButton(job) {
        onShowBigCard(job); // Passe les données du job au parent
    }

    useEffect(() => {
        const getInfos = async () => {
            const response = await axios.get('http://localhost:4000/api/jobs');
            setInfos(response.data)
            return response.data;
        }
        getInfos();
    }, [])

    return (
        <div>
            {infos.map((item, key) => {
                return (
                    <div className="bg-white rounded-xl shadow-md border-1 border-zinc-200 p-6 mb-4" key={key}>
                        <h2>{item.title}</h2>
                        <h3 className="text-zinc-600">{item.company ? item.company.name : "Entreprise inconnue"}</h3>
                        <p>{item.description}</p>
                        <div className='flex justify-end'>
                            <button onClick={() => OnClickButton(item)} className="bg-purple-500 text-white px-4 py-2 rounded-xl font-bold mt-4">
                                Learn more
                            </button>
                        </div>
                    </div>
                )
            })}

        </div>

    );
};

export default Card;
