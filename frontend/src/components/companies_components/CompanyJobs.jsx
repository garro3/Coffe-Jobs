import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  updateJob,
  createJob,
  getAllJobs,
  getCompanyById,
  getInfos,
} from "../../services/api";

const CompanyJobs = () => {
  // ==================== ÉTATS ====================
  // États pour le formulaire de création de job
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [salary, setSalary] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  // États pour les données
  const [companyId, setCompanyId] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [company, setCompany] = useState([]);
  const [infosUser, setInfosUser] = useState([]);
  const [jobChoosen, setJobChoosen] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingJobId, setEditingJobId] = useState(null);

  // ==================== FONCTIONS ====================
  // Fonction pour récupérer l'ID de la société
  const getCompanyId = async () => {
    try {
      const companyID = await axios.get(
        "http://localhost:4000/api/users/getInfos"
      );
      console.log(companyID.data.data.id);
      setCompanyId(companyID.data.data.id);
    } catch (error) {
      console.error("Erreur lors de la récupération de l'ID:", error);
    }
  };

  // Fonction pour charger toutes les données
  const fetchData = async () => {
    try {
      const [jobsData, getInfo] = await Promise.all([getAllJobs(), getInfos()]);
      await getCompanyId();
      const companyData = await getCompanyById(getInfo.data.id);

      setInfosUser(getInfo);
      setCompany(companyData);
      setJobs(jobsData);
    } catch (error) {
      console.error("Erreur lors du chargement des données:", error);
    }
  };

  // Fonction pour soumettre le formulaire de création de job
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const jobData = {
        title,
        description,
        salary: parseInt(salary, 10),
        location,
        company_id: companyId,
      };

      await createJob(jobData);
      setMessage("Job created successfully!");

      // Réinitialiser le formulaire
      setTitle("");
      setDescription("");
      setSalary("");
      setLocation("");
    } catch (err) {
      setMessage("Error creating job: " + err.message);
    }
  };

  // Fonction pour éditer un job
  const handleEditJob = async (e, jobId) => {
    e.preventDefault();
    try {
      const jobData = {
        title,
        description,
        salary: parseInt(salary, 10),
        location,
        company_id: companyId,
      };

      await updateJob(jobId, jobData);
      setMessage("Job updated successfully!");

      // Réinitialiser le formulaire et sortir du mode édition
      setTitle("");
      setDescription("");
      setSalary("");
      setLocation("");
      setIsEditing(false);
      setEditingJobId(null);

      // Recharger les données pour voir les modifications
      await fetchData();
    } catch (err) {
      setMessage("Error updating job: " + err.message);
    }
  };

  // Fonction pour initier l'édition d'un job
  const startEditJob = (job) => {
    setTitle(job.title);
    setDescription(job.description);
    setSalary(job.salary.toString());
    setLocation(job.location);
    setIsEditing(true);
    setEditingJobId(job.id);
    setMessage("");
  };

  // Fonction pour annuler l'édition
  const cancelEdit = () => {
    setTitle("");
    setDescription("");
    setSalary("");
    setLocation("");
    setIsEditing(false);
    setEditingJobId(null);
    setMessage("");
  };

  useEffect(() => {
    fetchData();
  }, []);

  console.log(jobs);

  return (
    <div>
      <div className="bg-white p-6 rounded-lg shadow-md w-1/2 m-10">
        {/* Section de création/édition de job */}
        <h3 className="text-lg font-semibold mb-4">
          {isEditing ? "Edit Job" : "Create a Job"}
        </h3>

        <form
          onSubmit={
            isEditing ? (e) => handleEditJob(e, editingJobId) : handleSubmit
          }
          className="grid grid-cols-1 gap-4"
        >
          {/* Champ Titre */}
          <div>
            <label className="block font-bold mb-2">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          {/* Champ Description */}
          <div>
            <label className="block font-bold mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
              rows="3"
              required
            />
          </div>

          {/* Champ Salaire */}
          <div>
            <label className="block font-bold mb-2">Salary</label>
            <input
              type="number"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          {/* Champ Localisation */}
          <div>
            <label className="block font-bold mb-2">Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          {/* Bouton de soumission */}
          <button
            type="submit"
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 mt-4"
          >
            {isEditing ? "Update Job" : "Create Job"}
          </button>

          {/* Bouton d'annulation en mode édition */}
          {isEditing && (
            <button
              type="button"
              onClick={cancelEdit}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 mt-2"
            >
              Cancel
            </button>
          )}

          {/* Message de retour */}
          {message && (
            <p className="mt-2 text-green-600 font-semibold">{message}</p>
          )}
        </form>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md w-1/2 m-10">
        {/* Section d'affichage des jobs */}

        <div className="bg-white w-full border border-zinc-200 shadow-lg p-4 rounded">
          <h1 className="text-center font-bold text-xl">Jobs list</h1>
          <div className="bg-zinc-200 h-0.5 rounded my-4"></div>
          {/* card */}

          {Array.isArray(company.jobs) && company.jobs.length === 0 ? (
            <div className="text-center text-zinc-600">
              You don't have posted a job yet. <br />
              Go to <span className="text-blue-400">Jobs section</span> and add
              some job!
            </div>
          ) : (
            <div>
              {Array.isArray(company.jobs) &&
                company.jobs.map((item, key) => {
                  console.log("item", item);
                  return (
                    <div
                      className="w-full border border-zinc-400 rounded p-2 mb-2 hover:bg-gray-50"
                      key={key}
                    >
                      <div className="flex justify-between">
                        <h1 className="font-bold text-xl">{item?.title}</h1>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <p className="text-sm text-zinc-500">
                          Click edit to modify this job
                        </p>
                        <button
                          onClick={() => startEditJob(item)}
                          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm"
                        >
                          Edit
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyJobs;
