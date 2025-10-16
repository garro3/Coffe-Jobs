import { useState } from "react";
import axios from "axios";

export default function FormApply({ jobId }) {

  // ===== ÉTATS DU COMPOSANT =====
  const [message, setMessage] = useState(""); // Message de candidature
  const [loading, setLoading] = useState(false); // État de chargement
  const [error, setError] = useState(""); // Message d'erreur
  const [success, setSuccess] = useState(""); // Message de succès

  // Configuration pour envoyer les cookies avec les requêtes
  axios.defaults.withCredentials = true;

  // ===== FONCTION POUR RÉCUPÉRER L'ID DE L'UTILISATEUR =====
  const getUserId = async () => {
    const response = await axios.get(`http://localhost:4000/api/users/getInfos`);
    return response.data.data.id;
  };

  // ===== FONCTION POUR SOUMETTRE LA CANDIDATURE =====
  const onSubmitButton = async (event) => {
    event.preventDefault();

    // 1. Vérifier que le message n'est pas vide
    if (!message.trim()) {
      setError("Please fill the message field.");
      return;
    }

    // 2. Démarrer le chargement et nettoyer les messages
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // 3. Récupérer l'ID de l'utilisateur connecté
      const userId = await getUserId();

      // 4. Debug : afficher les IDs dans la console
      console.log("User ID:", userId);
      console.log("Job ID:", jobId);

      // 5. Envoyer la candidature au serveur
      const response = await axios.post("http://localhost:4000/api/applications",
        {
          message: message, // Message de motivation
          user_id: userId, // ID de l'utilisateur
          job_id: jobId, // ID du job
        }
      );

      // 6. Succès : afficher le message et vider le formulaire
      console.log("✅ Candidature créée:", response.data);
      setSuccess("Application submitted successfully!");
      setMessage("");
    } catch (err) {
      // 7. Erreur : afficher le message d'erreur
      console.error("Erreur:", err);
      setError(
        err.response?.data?.message ||
          "Error submitting application"
      );
    } finally {
      // 8. Arrêter le chargement dans tous les cas
      setLoading(false);
    }
  };

  // ===== RENDU DU FORMULAIRE =====
  return (
    <div className="container mx-auto p-4">
      <form className="w-full max-w-sm" onSubmit={onSubmitButton}>
        {/* Champ de saisie du message */}
        <div className="md:flex md:items-center mb-6">
          <div className="md:w-1/3">
            <label
              className="block text-gray-500 font-bold md:text-left mb-1 md:mb-0 pr-4"
              htmlFor="inline-message"
            >
              Message
            </label>
          </div>
          <div className="md:w-2/3">
            <textarea
              className="bg-gray-50 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
              id="inline-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Why are you interested in this position?"
              rows="4"
              required
            />
          </div>
        </div>

        {/* Affichage des messages d'erreur */}
        {error && <div className="mb-4 text-red-600 text-sm">{error}</div>}

        {/* Affichage des messages de succès */}
        {success && (
          <div className="mb-4 text-green-600 text-sm">{success}</div>
        )}

        {/* Bouton de soumission */}
        <div className="md:flex md:items-center">
          <div className="md:w-1/3"></div>
          <div className="md:w-2/3">
            <button
              className="shadow bg-purple-500 hover:bg-purple-400 focus:shadow-outline focus:outline-none text-white font-bold py-2 px-4 rounded disabled:opacity-50"
              type="submit"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Apply"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
