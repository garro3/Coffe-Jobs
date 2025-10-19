import { useState } from 'react';
import axios from 'axios';

export default function FormApply({ jobId }) {
  // ===== COMPONENT STATES =====
  const [message, setMessage] = useState(''); // Application message
  const [loading, setLoading] = useState(false); // Loading state
  const [error, setError] = useState(''); // Error message
  const [success, setSuccess] = useState(''); // Success message

  // Configuration to send cookies with requests
  axios.defaults.withCredentials = true;

  // ===== FUNCTION TO GET USER ID =====
  const getUserId = async () => {
    const response = await axios.get(
      `http://localhost:4000/api/users/getInfos`
    );
    return response.data.data.id;
  };

  // ===== FUNCTION TO SUBMIT APPLICATION =====
  const onSubmitButton = async (event) => {
    event.preventDefault();

    // 1. Check that message is not empty
    if (!message.trim()) {
      setError('Please fill the message field.');
      return;
    }

    // 2. Start loading and clear messages
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // 3. Get connected user's ID
      const userId = await getUserId();

      // 4. Debug: display IDs in console
      console.log('User ID:', userId);
      console.log('Job ID:', jobId);

      // 5. Send application to server
      const response = await axios.post(
        'http://localhost:4000/api/applications',
        {
          message: message, // Motivation message
          user_id: userId, // User ID
          job_id: jobId, // Job ID
        }
      );

      // 6. Success: display message and clear form
      console.log('Application created:', response.data);
      setSuccess('Application submitted successfully!');
      setMessage('');
    } catch (err) {
      // 7. Error: display error message
      console.error('Error:', err);
      setError(err.response?.data?.message || 'Error submitting application');
    } finally {
      // 8. Stop loading in all cases
      setLoading(false);
    }
  };

  // ===== FORM RENDERING =====
  return (
    <div className="w-full">
      <form className="space-y-4" onSubmit={onSubmitButton}>
        {/* Message input field */}
        <div>
          <label
            className="block text-zinc-700 font-semibold mb-2 text-sm"
            htmlFor="inline-message"
          >
            Cover Letter / Motivation
          </label>
          <textarea
            className="w-full bg-white border-2 border-zinc-200 rounded-lg py-3 px-4 text-zinc-700 leading-relaxed focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200"
            id="inline-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us why you're interested in this position and what makes you a great fit..."
            rows="5"
            required
          />
          <p className="text-xs text-zinc-500 mt-1">Minimum 10 characters</p>
        </div>

        {/* Error messages display */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 text-red-500 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-red-700 text-sm font-medium">{error}</span>
            </div>
          </div>
        )}

        {/* Success messages display */}
        {success && (
          <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 text-green-500 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-green-700 text-sm font-medium">
                {success}
              </span>
            </div>
          </div>
        )}

        {/* Submit button */}
        <div className="flex justify-end">
          <button
            className="bg-purple-500 hover:bg-purple-600 disabled:bg-purple-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2"
            type="submit"
            disabled={loading}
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
                Submitting...
              </>
            ) : (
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
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
                Submit Application
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
