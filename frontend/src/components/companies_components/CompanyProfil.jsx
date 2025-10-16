import React, { useEffect, useState } from "react";
import axios from "axios";
import UploadImage from "../UploadImage";

const CompanyProfil = () => {
  const [companyInfo, setCompanyInfo] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [message, setMessage] = useState("");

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
      setMessage("Profile updated successfully!");
      setIsEditing(false);
      await getInfos();
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Error updating profile";
      setMessage(errorMessage);
    }
  };

  if (!companyInfo) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-purple-100 via-zinc-50 to-blue-100">
        <span className="text-zinc-400 text-lg">No company data available.</span>
      </div>
    );
  }

  const company = companyInfo.data;
  console.log(company)

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-100 via-zinc-50 to-blue-100 flex flex-col items-center py-12">
      <div className="w-full max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-12 mb-12">
          {/* Logo and main info */}
          <div className="flex flex-col items-center md:items-start md:w-1/3">
            {company.profile_image ? (
              <img
                src={`${company.profile_image !== null && "http://localhost:4000" + company.profile_image || '/user.png'}`}
                alt="Company Logo"
                className="object-contain h-32 w-32 rounded-full border-4 border-zinc-100 shadow-lg mb-4"
              />
            ) : (
              <div className="h-32 w-32 flex items-center justify-center rounded-full bg-zinc-100 border-4 border-purple-300 shadow-lg mb-4">
                <span className="text-4xl font-bold text-purple-500">
                  {company.name ? company.name[0].toUpperCase() : "?"}
                </span>
              </div>
            )}
            <h1 className="text-4xl font-extrabold text-zinc-800 mb-2 text-center md:text-left">
              {company.name}
            </h1>
            <p className="text-lg text-zinc-500 italic text-center md:text-left">
              {company.slogan || "Innovating the future together."}
            </p>
            <div className="mt-2 flex gap-2">
              {company.approved ? (
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Approved
                </span>
              ) : (
                <span className="bg-yellow-400 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Pending Approval
                </span>
              )}
            </div>
            <button
              onClick={() => setIsEditing(true)}
              className="mt-6 bg-purple-600 text-white px-6 py-2 rounded-lg font-medium shadow hover:bg-purple-700 transition"
            >
              Edit Profile
            </button>

            <UploadImage />
          </div>
          {/* Details */}
          <div className="flex-1 flex flex-col gap-8 justify-center">
            <div className="bg-white rounded-xl shadow border border-zinc-100 p-8">
              <h2 className="text-2xl font-bold text-purple-700 mb-4">
                About Us
              </h2>
              <p className="text-zinc-700 text-lg">
                {company.description || (
                  <span className="italic text-zinc-400">
                    No description provided for this company.
                  </span>
                )}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow border border-zinc-100 p-6">
                <h3 className="text-base font-semibold text-zinc-700 mb-1">
                  Location
                </h3>
                <p className="text-zinc-800 text-sm">
                  {company.location || (
                    <span className="italic text-zinc-400">Not specified</span>
                  )}
                </p>
              </div>
              <div className="bg-white rounded-xl shadow border border-zinc-100 p-6">
                <h3 className="text-base font-semibold text-zinc-700 mb-1">
                  SIRET
                </h3>
                <p className="text-zinc-800 text-sm">
                  {company.siret || <span className="italic text-zinc-400">N/A</span>}
                </p>
              </div>
              <div className="bg-white rounded-xl shadow border border-zinc-100 p-6">
                <h3 className="text-base font-semibold text-zinc-700 mb-1">
                  Industry
                </h3>
                <p className="text-zinc-800 text-sm">
                  {company.industry || (
                    <span className="italic text-zinc-400">Not specified</span>
                  )}
                </p>
              </div>
              <div className="bg-white rounded-xl shadow border border-zinc-100 p-6">
                <h3 className="text-base font-semibold text-zinc-700 mb-1">
                  Email
                </h3>
                <p className="text-zinc-800 text-sm">
                  {company.email || (
                    <span className="italic text-zinc-400">Not provided</span>
                  )}
                </p>
              </div>
              {company.website && (
                <div className="bg-white rounded-xl shadow border border-zinc-100 p-6">
                  <h3 className="text-base font-semibold text-zinc-700 mb-1">
                    Website
                  </h3>
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-700 hover:underline text-sm"
                  >
                    {company.website}
                  </a>
                </div>
              )}
              {company.employees && (
                <div className="bg-white rounded-xl shadow border border-zinc-100 p-6">
                  <h3 className="text-base font-semibold text-zinc-700 mb-1">
                    Employees
                  </h3>
                  <p className="text-zinc-800 text-sm">{company.employees}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Edit Form */}
      {isEditing && (
        <div className="fixed inset-0 bg-white bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg border border-zinc-100">
            <h3 className="text-lg font-semibold mb-6 text-zinc-800">
              Edit Company Information
            </h3>
            <div className="grid grid-cols-1 gap-5">
              <div>
                <label className="block font-medium mb-2 text-zinc-700">
                  Company Name
                </label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder={company.name}
                  className="w-full p-3 border border-zinc-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block font-medium mb-2 text-zinc-700">
                  Location
                </label>
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder={company.location}
                  className="w-full p-3 border border-zinc-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block font-medium mb-2 text-zinc-700">
                  Description
                </label>
                <textarea
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder={company.description}
                  rows="3"
                  className="w-full p-3 border border-zinc-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                />
              </div>
            </div>
            {message && (
              <p className="mt-4 text-green-600 font-semibold">{message}</p>
            )}
            <div className="mt-8 flex gap-3 justify-end">
              <button
                onClick={sendChange}
                className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium shadow hover:bg-purple-700 transition"
              >
                Save Changes
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-zinc-400 text-white px-6 py-2 rounded-lg font-medium shadow hover:bg-zinc-500 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyProfil;
