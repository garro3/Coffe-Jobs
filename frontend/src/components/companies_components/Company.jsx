import { useEffect, useState } from "react";
import axios from "axios";
import CompanyProfil from "./CompanyProfil";
import CompanyMessage from "./CompanyMessage";
import CompanyJobs from "./CompanyJobs";

const Company = () => {
  const [companyInfo, setCompanyInfo] = useState(null);
  const [activeComponent, setActiveComponent] = useState('profil');

  useEffect(() => {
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
    getInfos();
  }, []);

  return (
    <div>
      <div className="flex flex-col items-center justify-center p-4 bg-gray-50">
        <nav>
          <ul className="flex space-x-8">
            <li>
              <button
                onClick={() => setActiveComponent('profil')}
                className="text-blue-700 font-medium hover:underline"
              >
                Profil Company
              </button>
            </li>
            <li>
              <button
                className="text-blue-700 font-medium hover:underline"
                onClick={() => setActiveComponent('message')}
              >
                Messages
              </button>
            </li>
            <li>
              <button
                className="text-blue-700 font-medium hover:underline"
                onClick={() => setActiveComponent('jobs')}
              >
                Jobs
              </button>
            </li>
          </ul>
        </nav>
      </div>
      {activeComponent === 'profil' && <CompanyProfil />}
      {activeComponent === 'message' && <CompanyMessage />}  
      {activeComponent === 'jobs' && <CompanyJobs />}
    </div>
  );
};

export default Company;
