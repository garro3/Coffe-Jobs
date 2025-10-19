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
                  <div className="flex gap-1">
                    <svg class="w-4 h-4 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                      <path fill-rule="evenodd" d="M11.4453 3.16795c.3359-.22393.7735-.22393 1.1094 0l6 4c.4595.30635.5837.92722.2773 1.38675-.1925.28877-.5092.44511-.832.44541-.1748.00016-.3515-.04546-.5112-.1406-.0146-.00873-.0292-.01789-.0435-.02746L16 7.86853v8.59597l-.2322-.2323c-.9763-.9763-2.5593-.9763-3.5356 0-.9763.9763-.9763 2.5593 0 3.5356L13.4645 21H8V7.86853l-1.44532.96352c-.45952.30635-1.08039.18218-1.38675-.27735-.30635-.45953-.18217-1.0804.27735-1.38675l6.00002-4ZM11 11c-.5523 0-1 .4477-1 1s.4477 1 1 1h2c.5523 0 1-.4477 1-1s-.4477-1-1-1h-2Zm-1-2c0-.55228.4477-1 1-1h2c.5523 0 1 .44772 1 1s-.4477 1-1 1h-2c-.5523 0-1-.44772-1-1Z" clip-rule="evenodd" />
                      <path d="M21 13.708v-1.583c0-.448-.298-.8414-.7293-.9627L18 10.5237v3.9408l.2322-.2323c.7484-.7483 1.853-.923 2.7678-.5242ZM6 10.5237l-2.27075.6386C3.29797 11.2836 3 11.677 3 12.125V20c0 .5523.44772 1 1 1h2V10.5237Z" />
                      <path fill-rule="evenodd" d="M20.7071 15.2929c.3905.3905.3905 1.0237 0 1.4142l-4 4c-.3905.3905-1.0237.3905-1.4142 0l-2-2c-.3905-.3905-.3905-1.0237 0-1.4142.3905-.3905 1.0237-.3905 1.4142 0L16 18.5858l3.2929-3.2929c.3905-.3905 1.0237-.3905 1.4142 0Z" clip-rule="evenodd" />
                    </svg>

                    Approved

                  </div>
                </span>
              ) : (
                <span className="bg-gray-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  <div className="flex items-center gap-2">
                    <svg class="w-4 h-4 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.07144 20v-9l-4 1.125V20h4Zm0 0h7.99996m-7.99996 0V6.66667M16.0714 20v-9l1.5.4219M16.0714 20h1m-1 0V6.66667m2 1.33333-6-4-5.99996 4m4.99996 1h2m-2 3h2m7 8h.01m-.01-3v-4" />
                    </svg>

                  Pending Approval
                  </div>
                </span>
              )}
              {company.partner && (
                <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  <div className="flex items-center justify-center gap-1">
                    <svg class="w-4 h-4 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                      <path fill-rule="evenodd" d="M12 2c-.791 0-1.55.314-2.11.874l-.893.893a.985.985 0 0 1-.696.288H7.04A2.984 2.984 0 0 0 4.055 7.04v1.262a.986.986 0 0 1-.288.696l-.893.893a2.984 2.984 0 0 0 0 4.22l.893.893a.985.985 0 0 1 .288.696v1.262a2.984 2.984 0 0 0 2.984 2.984h1.262c.261 0 .512.104.696.288l.893.893a2.984 2.984 0 0 0 4.22 0l.893-.893a.985.985 0 0 1 .696-.288h1.262a2.984 2.984 0 0 0 2.984-2.984V15.7c0-.261.104-.512.288-.696l.893-.893a2.984 2.984 0 0 0 0-4.22l-.893-.893a.985.985 0 0 1-.288-.696V7.04a2.984 2.984 0 0 0-2.984-2.984h-1.262a.985.985 0 0 1-.696-.288l-.893-.893A2.984 2.984 0 0 0 12 2Zm3.683 7.73a1 1 0 1 0-1.414-1.413l-4.253 4.253-1.277-1.277a1 1 0 0 0-1.415 1.414l1.985 1.984a1 1 0 0 0 1.414 0l4.96-4.96Z" clip-rule="evenodd" />
                    </svg>

                    <p className="text-center">Partner</p>
                  </div>
                </div>
              )}
            </div>
            <button
              onClick={() => setIsEditing(true)}
              className="mt-6 bg-purple-600 text-white px-6 py-2 rounded-lg font-medium shadow hover:bg-purple-700 transition"
            >
              Edit Profile
            </button>

            {/* <UploadImage /> */}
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
