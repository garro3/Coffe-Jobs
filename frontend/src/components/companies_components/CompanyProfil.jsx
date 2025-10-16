import React, { useEffect, useState } from "react";
import axios from "axios";

const CompanyProfil = () => {
  // État pour stocker les informations de la société récupérées de l'API
  const [companyInfo, setCompanyInfo] = useState(null);

  // État pour contrôler l'affichage du formulaire d'édition
  const [isEditing, setIsEditing] = useState(false);

  // États pour stocker les nouvelles valeurs saisies dans le formulaire
  const [newName, setNewName] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newDescription, setNewDescription] = useState("");

  // État pour afficher les messages de succès/erreur
  const [message, setMessage] = useState("");

  // Fonction pour récupérer les informations de la société
  const getInfos = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4000/api/users/getInfos"
      );
      setCompanyInfo(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getInfos();
  }, []);

  // Fonction pour envoyer les modifications du profil à l'API
  const sendChange = async () => {
    try {
      const dataToSend = {
        name: newName || companyInfo?.data?.name,
        location: newLocation || companyInfo?.data?.location,
        description: newDescription || companyInfo?.data?.description,
      };
      await axios.put(
        `http://localhost:4000/api/compagnies/${companyInfo.data.id}`,
        dataToSend
      );
      // Affichage du message de succès et fermeture du formulaire
      setMessage("Profile updated successfully!");
      setIsEditing(false);
      // Recharger les informations mises à jour
      await getInfos();
    } catch (err) {
      // Affichage du message d'erreur spécifique de l'API
      const errorMessage =
        err.response?.data?.message || "Error updating profile";
      setMessage(errorMessage);
    }
  };

  return (
    <div>
      {/* Section d'affichage des informations actuelles de la société */}
      <div className="mt-10">
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 max-w-md mx-auto">
          {/* Logo de l'entreprise */}
          <div className="flex justify-center mb-4">
            <img
              src={companyInfo?.data?.logo || "default-logo.png"}
              alt={`${companyInfo?.data?.name} logo`}
              className="w-24 h-24 object-cover rounded-full border-4 border-purple-500 shadow-lg"
            />
          </div>

          {/* Nom de l'entreprise */}
          <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">
            {companyInfo?.data?.name || "Nom de l'entreprise"}
          </h1>

          {/* Localisation */}
          <p className="text-center text-gray-600 text-sm mb-4">
            {companyInfo?.data?.location || "Localisation inconnue"}
          </p>

          {/* Description */}
          <p className="text-gray-700 text-sm leading-relaxed mb-4">
            {companyInfo?.data?.description ||
              "Cette entreprise n'a pas encore ajouté de description."}
          </p>
          {/* SIRET */}
          <p className="text-gray-700 text-sm leading-relaxed mb-4">
            <strong>SIRET :</strong>{" "}
            {companyInfo?.data?.siret ||
              "Cette entreprise n'a pas encore ajouté de SIRET."}
          </p>

          {/* Informations supplémentaires */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h2 className="text-lg font-semibold text-purple-700 mb-2">
              Informations supplémentaires
            </h2>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>
                <strong>Nombre d'employés :</strong>{" "}
                {companyInfo?.data?.employees || "N/A"}
              </li>
              <li>
                <strong>Site web :</strong>{" "}
                {companyInfo?.data?.website ? (
                  <a
                    href={companyInfo.data.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 hover:underline"
                  >
                    {companyInfo.data.website}
                  </a>
                ) : (
                  "Non disponible"
                )}
              </li>
              <li>
                <strong>Industrie :</strong>{" "}
                {companyInfo?.data?.industry || "Non spécifiée"}
              </li>
            </ul>
          </div>

          {/* Bouton pour déclencher l'édition */}
          <div className="mt-4">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>
      {/* Formulaire d'édition - s'affiche seulement si isEditing est true */}
      {isEditing && (
        <div className="bg-white p-6 rounded-lg shadow-md w-1/2 max-w-md mx-auto mt-10">
          <h3 className="text-lg font-semibold mb-4">
            Edit Company Information
          </h3>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block font-bold mb-2">Company Name</label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder={companyInfo?.data?.name}
                className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block font-bold mb-2">Location</label>
              <input
                type="text"
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                placeholder={companyInfo?.data?.location}
                className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block font-bold mb-2">Description</label>
              <textarea
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder={companyInfo?.data?.description}
                rows="3"
                className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {message && (
            <p className="mt-4 text-green-600 font-semibold">{message}</p>
          )}
          <div className="mt-6 flex gap-2">
            <button
              onClick={sendChange}
              className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
            >
              Save Changes
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyProfil;
