import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  updateJob,
  createJob,
  getAllJobs,
  getCompanyById,
  getInfos,
} from '../../services/api';

const CompanyJobs = () => {
  // ==================== STATES ====================
  // States for job creation form
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [salary, setSalary] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');

  // States for data
  const [companyId, setCompanyId] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [company, setCompany] = useState([]);
  const [infosUser, setInfosUser] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingJobId, setEditingJobId] = useState(null);

  // ==================== FUNCTIONS ====================
  // Function to get company ID
  const getCompanyId = async () => {
    try {
      const companyID = await axios.get(
        'http://localhost:4000/api/users/getInfos'
      );
      console.log(companyID.data.data.id);
      setCompanyId(companyID.data.data.id);
    } catch (error) {
      console.error('Error retrieving ID:', error);
    }
  };

  // Function to load all data
  const fetchData = async () => {
    try {
      const [jobsData, getInfo] = await Promise.all([getAllJobs(), getInfos()]);
      await getCompanyId();
      const companyData = await getCompanyById(getInfo.data.id);

      setInfosUser(getInfo);
      setCompany(companyData);
      setJobs(jobsData);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  // Function to submit job creation form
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
      setMessage('Job created successfully!');

      // Reset form
      setTitle('');
      setDescription('');
      setSalary('');
      setLocation('');
    } catch (err) {
      setMessage('Error creating job: ' + err.message);
    }
    await fetchData();
  };

  // Function to edit a job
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
      setMessage('Job updated successfully!');

      // Reset form and exit edit mode
      setTitle('');
      setDescription('');
      setSalary('');
      setLocation('');
      setIsEditing(false);
      setEditingJobId(null);

      // Reload data to see changes
      await fetchData();
    } catch (err) {
      setMessage('Error updating job: ' + err.message);
    }
  };

  // Function to initiate job editing
  const startEditJob = (job) => {
    setTitle(job.title);
    setDescription(job.description);
    setSalary(job.salary.toString());
    setLocation(job.location);
    setIsEditing(true);
    setEditingJobId(job.id);
    setMessage('');
  };

  // Function to cancel editing
  const cancelEdit = () => {
    setTitle('');
    setDescription('');
    setSalary('');
    setLocation('');
    setIsEditing(false);
    setEditingJobId(null);
    setMessage('');
  };

  useEffect(() => {
    fetchData();
  }, []);

  console.log(jobs);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-100 via-zinc-50 to-blue-100 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Jobs display section */}
          <div className="bg-white rounded-xl shadow border border-zinc-100 p-6">
            <h1 className="text-center font-bold text-xl text-zinc-800 mb-4">
              Jobs List
            </h1>
            <div className="bg-zinc-200 h-0.5 rounded mb-4"></div>

            {Array.isArray(company.jobs) && company.jobs.length === 0 ? (
              <div className="text-center text-zinc-500 text-sm py-8">
                You don't have posted a job yet. <br />
                Go to{' '}
                <span className="text-purple-600 font-medium">
                  Jobs section
                </span>{' '}
                and add some job!
              </div>
            ) : (
              <div className="space-y-3 overflow-y-auto max-h-96">
                {Array.isArray(company.jobs) &&
                  company.jobs.map((item, key) => {
                    return (
                      <div
                        className="w-full border border-zinc-200 rounded-lg p-4 hover:shadow-md transition"
                        key={key}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <h1 className="font-bold text-lg text-zinc-800">
                            {item?.title}
                          </h1>
                          <button
                            onClick={() => startEditJob(item)}
                            className="bg-purple-600 text-white px-3 py-1 rounded-lg hover:bg-purple-700 text-sm transition"
                          >
                            Edit
                          </button>
                        </div>
                        <p className="text-sm text-zinc-600 line-clamp-2">
                          {item?.description}
                        </p>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>

          {/* Job creation/editing section */}
          <div className="bg-white rounded-xl shadow border border-zinc-100 p-6">
            <h3 className="text-xl font-bold text-zinc-800 mb-4 text-center">
              {isEditing ? 'Edit Job' : 'Create a Job'}
            </h3>
            <div className="bg-zinc-200 h-0.5 rounded mb-6"></div>

            <form
              onSubmit={
                isEditing ? (e) => handleEditJob(e, editingJobId) : handleSubmit
              }
              className="grid grid-cols-1 gap-4"
            >
              {/* Title field */}
              <div>
                <label className="block font-semibold text-zinc-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-3 border border-zinc-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                  required
                />
              </div>

              {/* Description field */}
              <div>
                <label className="block font-semibold text-zinc-700 mb-2">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-3 border border-zinc-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                  rows="3"
                  required
                />
              </div>

              {/* Salary field */}
              <div>
                <label className="block font-semibold text-zinc-700 mb-2">
                  Salary
                </label>
                <input
                  type="number"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  className="w-full p-3 border border-zinc-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                  required
                />
              </div>

              {/* Location field */}
              <div>
                <label className="block font-semibold text-zinc-700 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full p-3 border border-zinc-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                  required
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition mt-2"
              >
                {isEditing ? 'Update Job' : 'Create Job'}
              </button>

              {/* Cancel button in edit mode */}
              {isEditing && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="bg-zinc-400 text-white px-4 py-2 rounded-lg font-medium hover:bg-zinc-500 transition"
                >
                  Cancel
                </button>
              )}

              {/* Feedback message */}
              {message && (
                <p className="mt-2 text-green-600 font-semibold text-center">
                  {message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyJobs;
