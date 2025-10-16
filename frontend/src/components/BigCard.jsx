import React, { useState } from "react";
import FormApply from "./FormApply";
import RegisterApply from "./RegisterApply";
import axios from "axios";

const BigCard = ({ job }) => {
  // États pour gérer la visibilité des formulaires
  const [showForm, setShowForm] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fonction pour vérifier l'authentification de l'utilisateur
  const checkAuth = async () => {
    try {
      const response = await axios.get(
        `http://localhost:4000/api/users/checkAuth`,
        { withCredentials: true }
      );
      console.log("Auth check:", response.data);
      return true; // Utilisateur connecté
    } catch (error) {
      console.log("User not authenticated:", error.response?.data);
      return false; // Utilisateur non connecté
    }
  };

  // Fonction pour afficher les formulaires quand on clique sur le bouton
  const OnClickButton = async () => {
    setLoading(true);
    const authStatus = await checkAuth();
    setIsAuthenticated(authStatus);
    setShowForm(true);
    setLoading(false);
  };

  // Fonction pour gérer le succès de l'inscription
  const handleRegistrationSuccess = () => {
    setIsAuthenticated(true); // L'utilisateur est maintenant connecté
  };

  return (
    <div>
      <div className="border rounded-lg border-zinc-200 p-4 bg-white">
        {/* Intitulé */}
        <div className="">
          <h1 className="text-2xl md:text-4xl font-bold">
            {job?.title || "Intitulé du post"}
          </h1>
          <h3 className="text-lg md:text-xl text-zinc-700">
            {job?.company?.name || "Nom de la boite"}
          </h3>
          <div className="mt-2">
            <h3>{job?.location || "Ville"}</h3>
            <h3>{job?.type || "Temps plein / Partiel / ect..."}</h3>
          </div>
          <div className="mt-4">
            {!showForm ? (
              <button
                onClick={OnClickButton}
                className="bg-purple-500 px-4 py-2 rounded-xl text-white font-bold"
                disabled={loading}
              >
                {loading ? "Loading..." : "Apply now"}
              </button>
            ) : (
              <button
                onClick={() => {
                  setShowForm(false);
                  setIsAuthenticated(null);
                }}
                className="bg-gray-500 px-4 py-2 rounded-xl text-white font-bold"
              >
                Cancel
              </button>
            )}
          </div>
          {/* Afficher les formulaires selon l'état d'authentification */}
          {showForm && (
            <div className="mt-4">
              {isAuthenticated ? (
                // Utilisateur connecté : afficher seulement FormApply
                <FormApply jobId={job?.id} />
              ) : (
                // Utilisateur non connecté : afficher Register ET FormApply
                <div>
                  <div className="mb-1 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-yellow-800 font-semibold">
                      You need to register or login to apply for this job.
                    </p>
                    <p className="text-yellow-700 text-sm">
                      Please create an account below to continue with your application.
                    </p>
                  </div>
                  <RegisterApply onRegistrationSuccess={handleRegistrationSuccess} />
                  <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-blue-800 font-semibold mb-2">
                      After registration, complete your application:
                    </p>
                    <FormApply jobId={job?.id} />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Description  */}
        <div className="mt-8">
          <h1 className="text-xl md:text-3xl font-semibold">Description</h1>
          <p className="mt-2 text-sm md:text-base">
            {job?.description ||
              "Lorem Ipsum is simply dummy text of the printing and typesetting industry..."}
          </p>
        </div>

        {/* Salaire */}
        <div>
          <h1 className="text-xl md:text-3xl font-semibold mt-6">Salaire</h1>
          <h3>Estimation de salaire :</h3>
          <div className="mt-2">
            <p>
              <span className="bg-zinc-300 text-zinc-800 p-2 rounded">
                {job?.salary_min || "1889"}€
              </span>{" "}
              -{" "}
              <span className="bg-zinc-300 text-zinc-800 p-2 rounded">
                {job?.salary_max || "2199"}€
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BigCard;
