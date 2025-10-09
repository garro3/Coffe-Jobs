import { useState } from 'react'
import axios from 'axios'

export default function FormApply({ jobId, userId }) {
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const onSubmitButton = async (event) => {
        event.preventDefault();
        
        if(!message.trim()){
            setError("Please fill the message field.")
            return;
        }
        
        setLoading(true);
        setError("");
        setSuccess("");
        
        try {
            const createApplication = await axios.post('http://localhost:4000/api/applications', {
                message: message,
                user_id: userId,
                job_id: jobId,
            })
            const dataResponse = await createApplication.data;
            console.log(dataResponse)
            setSuccess("Application submitted successfully!")
            setMessage(""); // Clear form on success
        }catch(err){
            console.log("Error when posting application: ", err)
            setError(err.response?.data?.message || err.message || "Error submitting application");
        } finally {
            setLoading(false);
        }
    }

    return (

        <div className="container mx-auto p-4">
        <form className="w-full max-w-sm" onSubmit={onSubmitButton}>
            <div className="md:flex md:items-center mb-6">
                <div className="md:w-1/3">
                    <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4" htmlFor="inline-message">
                        Message
                    </label>
                </div>
                <div className="md:w-2/3">
                    <textarea 
                        className="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500" 
                        id="inline-message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Why are you interested in this position?"
                        rows="4"
                        required
                    />
                </div>
            </div>

            {error && (
                <div className="mb-4 text-red-600 text-sm">
                    {error}
                </div>
            )}

            {success && (
                <div className="mb-4 text-green-600 text-sm">
                    {success}
                </div>
            )}
           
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
