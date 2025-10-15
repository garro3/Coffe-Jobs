import { createJob } from "../../services/api";
import { useEffect, useState } from "react";
import axios from "axios";

const CompanyJobs = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [salary, setSalary] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
    const [companyId, setCompanyId] = useState(null);

  useEffect(() => {
    const CompanyId = async () => {
      const companyID = await axios.get(
        "http://localhost:4000/api/users/getInfos"
      );
      console.log(companyID.data.data.id);
      setCompanyId(companyID.data.data.id);
    };
    CompanyId();
  }, []);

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
      setTitle("");
      setDescription("");
      setSalary("");
      setLocation("");
    } catch (err) {
      setMessage("Error creating job: " + err.message);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-1/2 m-10">
      <h3 className="text-lg font-semibold mb-4">Create a Job</h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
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
        <button
          type="submit"
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 mt-4"
        >
          Create Job
        </button>
        {message && (
          <p className="mt-2 text-green-600 font-semibold">{message}</p>
        )}
      </form>
    </div>
  );
};

export default CompanyJobs;
