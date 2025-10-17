import { useState } from "react";
import CompanyProfil from "./CompanyProfil";
import CompanyMessage from "./CompanyMessage";
import CompanyJobs from "./CompanyJobs";

const Company = () => {
  const [activeComponent, setActiveComponent] = useState('profil');


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Modern Navigation Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex justify-center">
            <div className="flex space-x-8" role="tablist">
              <button
                onClick={() => setActiveComponent('profil')}
                role="tab"
                aria-selected={activeComponent === 'profil'}
                className={`relative py-4 px-6 text-sm font-medium transition-all duration-200 ${
                  activeComponent === 'profil'
                    ? 'text-purple-700 border-b-2 border-purple-500'
                    : 'text-gray-600 hover:text-gray-900 hover:border-b-2 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>Company Profile</span>
                </div>
              </button>
              
              <button
                onClick={() => setActiveComponent('message')}
                role="tab"
                aria-selected={activeComponent === 'message'}
                className={`relative py-4 px-6 text-sm font-medium transition-all duration-200 ${
                  activeComponent === 'message'
                    ? 'text-purple-700 border-b-2 border-purple-500'
                    : 'text-gray-600 hover:text-gray-900 hover:border-b-2 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span>Messages</span>
                </div>
              </button>
              
              <button
                onClick={() => setActiveComponent('jobs')}
                role="tab"
                aria-selected={activeComponent === 'jobs'}
                className={`relative py-4 px-6 text-sm font-medium transition-all duration-200 ${
                  activeComponent === 'jobs'
                    ? 'text-purple-700 border-b-2 border-purple-500'
                    : 'text-gray-600 hover:text-gray-900 hover:border-b-2 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0v2a2 2 0 002 2v8a2 2 0 01-2 2H8a2 2 0 01-2-2v-8a2 2 0 012-2V6" />
                  </svg>
                  <span>Job Offers</span>
                </div>
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1" role="tabpanel">
        {activeComponent === 'profil' && <CompanyProfil />}
        {activeComponent === 'message' && <CompanyMessage />}
        {activeComponent === 'jobs' && <CompanyJobs />}
      </div>
    </div>
  );
};

export default Company;
