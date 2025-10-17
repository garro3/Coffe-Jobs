import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCheck, faCircleExclamation, faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons';
import axios from "axios";
import { useState } from "react";


const SignIn = () => {
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const onSubmitButton = async (event) => {
        event.preventDefault();
        setMessage("");
        setSuccess("");
        setLoading(true);
        
        if (!email || !password) {
            setMessage("Please fill in all fields");
            setLoading(false);
            return;
        }
        
        try {
            const response = await axios.post('http://localhost:4000/api/users/unified-login', {
                email: email,
                password: password,
            });
            
            if (response.data.message === "Connexion etablished") {
                setSuccess(`Connection established! Welcome ${response.data.type}. Redirecting...`);
                setTimeout(() => window.location.reload(), 2000);
            }
        } catch (err) {
            console.log("Error when posting data: ", err.response);
            setMessage(err.response?.data?.message || "Connection failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full">
                <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
                        <p className="text-gray-600">Sign in to your account</p>
                    </div>

                    <form onSubmit={onSubmitButton} className="space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <FontAwesomeIcon icon={faEnvelope} className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <FontAwesomeIcon icon={faLock} className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="password"
                                    id="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                                    placeholder="Enter your password"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </button>
                    </form>

                    {message && (
                        <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
                            <div className="flex items-center">
                                <FontAwesomeIcon icon={faCircleExclamation} className="h-5 w-5 text-red-400 mr-2" />
                                <p className="text-sm text-red-800">{message}</p>
                            </div>
                        </div>
                    )}

                    {success && (
                        <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
                            <div className="flex items-center">
                                <FontAwesomeIcon icon={faUserCheck} className="h-5 w-5 text-green-400 mr-2" />
                                <p className="text-sm text-green-800">{success}</p>
                            </div>
                        </div>
                    )}

                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            Don't have an account?{" "}
                            <a href="/register" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                                Sign up here
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )

}

export default SignIn;