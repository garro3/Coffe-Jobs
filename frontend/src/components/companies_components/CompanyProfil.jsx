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
      {/* Titre de la section profil */}
      <h2 className="text-xl font-semibold mb-4">Company Profile</h2>

      {/* Section d'affichage des informations actuelles de la société */}
      <div className="bg-white p-6 rounded-lg shadow-md w-1/2 m-10">
        <p>Name: {companyInfo?.data?.name}</p>
        <p>Email: {companyInfo?.data?.email}</p>
        <p>Address: {companyInfo?.data?.location}</p>
        <p>Description: {companyInfo?.data?.description}</p>
        <p>SIRET: {companyInfo?.data?.siret}</p>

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

      {/* Formulaire d'édition - s'affiche seulement si isEditing est true */}
      {isEditing && (
        <div className="bg-white p-6 rounded-lg shadow-md w-1/2 m-10">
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
