import { useEffect, useState } from 'react';
import FormApply from './FormApply';
import RegisterApply from './RegisterApply';
import axios from 'axios';

const BigCard = ({ job }) => {
  // States to manage form visibility
  const [showForm, setShowForm] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState([]);

  // Function to check user authentication
  const checkAuth = async () => {
    try {
      const response = await axios.get(
        `http://localhost:4000/api/users/checkAuth`,
        { withCredentials: true }
      );
      console.log('Auth check:', response.data);
      return true; // User connected
    } catch (error) {
      console.log('User not authenticated:', error.response?.data);
      return false; // User not connected
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          'http://localhost:4000/api/users/getInfos'
        );
        setUser(response.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, []);

  console.log('user,', isAuthenticated);

  // Function to display forms when button is clicked
  const OnClickButton = async () => {
    setLoading(true);
    const authStatus = await checkAuth();
    setIsAuthenticated(authStatus);
    setShowForm(true);
    setLoading(false);
  };

  // Function to handle registration success
  const handleRegistrationSuccess = () => {
    setIsAuthenticated(true); // User is now connected
  };

  return (
    <div className="bg-white rounded-xl shadow border border-zinc-100 overflow-hidden">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-6 md:p-8">
        <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">
          {job?.title || 'Job Title'}
        </h1>
        <div className="flex flex-wrap items-center gap-3 text-white/90">
          <span className="flex items-center text-sm md:text-base font-medium">
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            <div className="flex gap-2 items-center">
              {job?.company?.name || 'Company Name'}
            </div>
          </span>
        </div>
      </div>

      {/* Job Info Tags */}
      <div className="px-6 md:px-8 py-4 bg-zinc-50 border-b border-zinc-100">
        <div className="flex flex-wrap gap-3">
          {job?.location && (
            <span className="inline-flex items-center bg-white border border-zinc-200 text-zinc-700 px-3 py-1.5 rounded-lg text-sm">
              <svg
                className="w-4 h-4 mr-2 text-blue-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {job.location}
            </span>
          )}
          {job?.type && (
            <span className="inline-flex items-center bg-white border border-zinc-200 text-zinc-700 px-3 py-1.5 rounded-lg text-sm">
              <svg
                className="w-4 h-4 mr-2 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {job.type}
            </span>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 md:p-8 space-y-6">
        {/* Apply Button */}
        <div>
          {!showForm && user.type !== 'company' ? (
            <button
              onClick={OnClickButton}
              disabled={loading}
              className="w-full md:w-auto bg-purple-500 hover:bg-purple-600 disabled:bg-purple-300 text-white px-6 py-3 rounded-lg font-semibold text-base transition-colors duration-200 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Loading...
                </>
              ) : (
                <div className="flex gap-2 items-center">
                  <>
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    Apply Now
                  </>
                </div>
              )}
            </button>
          ) : (
            <div>
              {user?.type !== 'company' && (
                <button
                  onClick={() => {
                    setShowForm(false);
                    setIsAuthenticated(null);
                  }}
                  className="w-full md:w-auto bg-zinc-500 hover:bg-zinc-600 text-white px-6 py-3 rounded-lg font-semibold text-base transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  Cancel Application
                </button>
              )}
            </div>
          )}
        </div>

        {/* Application Form */}
        {showForm && (
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-4 md:p-6 border border-purple-100">
            {isAuthenticated ? (
              <FormApply jobId={job?.id} />
            ) : (
              <div className="space-y-4">
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                  <div className="flex items-start">
                    <svg
                      className="w-5 h-5 text-yellow-400 mt-0.5 mr-3 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                      />
                    </svg>
                    <div>
                      <p className="text-yellow-800 font-semibold text-sm">
                        Authentication Required
                      </p>
                      <p className="text-yellow-700 text-xs mt-1">
                        Please create an account to apply for this position
                      </p>
                    </div>
                  </div>
                </div>
                <RegisterApply
                  onRegistrationSuccess={handleRegistrationSuccess}
                />
              </div>
            )}
          </div>
        )}

        {/* Description Section */}
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-zinc-800 mb-3 flex items-center gap-2">
            <svg
              className="w-6 h-6 text-purple-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Job Description
          </h2>
          <div className="bg-zinc-50 rounded-lg p-4 border border-zinc-100">
            <p className="text-sm md:text-base text-zinc-700 leading-relaxed whitespace-pre-line">
              {job?.description ||
                'No description available for this position.'}
            </p>
          </div>
        </div>

        {/* Salary Section */}
        {job?.salary && (
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-zinc-800 mb-3 flex items-center gap-2">
              <svg
                className="w-6 h-6 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Salary
            </h2>
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-100">
              <p className="text-sm text-zinc-600 mb-2">
                Expected compensation:
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-white text-green-700 font-bold px-4 py-2 rounded-lg border border-green-200 text-lg">
                  {job?.salary || '1889'}€
                </span>
                <span className="text-zinc-400 font-bold">—</span>

                <span className="text-sm text-zinc-500">per month</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BigCard;
