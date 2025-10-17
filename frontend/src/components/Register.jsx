import axios from "axios";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBuilding, faUser, faEnvelope, faLock, faPhone, faMapMarkerAlt, faIdCard, faCheckCircle, faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';

const Register = () => {
    const [userType, setUserType] = useState("");
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [num, setNum] = useState("");

    const [description, setDescription] = useState("");
    const [siret, setSiret] = useState("");
    const [location, setLocation] = useState("");

    const onSubmitButton = async (event) => {
        event.preventDefault();
        setMessage("");
        setSuccess("");
        setLoading(true);

        if (!name || !email || !password || !confirmPassword) {
            setMessage("Please fill in all required fields");
            setLoading(false);
            return;
        }

        if (password !== confirmPassword) {
            setMessage("Passwords do not match");
            setLoading(false);
            return;
        }

        if (userType === "applicant" && !num) {
            setMessage("Phone number is required for applicants");
            setLoading(false);
            return;
        }

        const role = userType === "enterprise" ? "recrutor" : "applicant";

        const nameSplitted = name.split(" ");

        try {
            
            if (userType === "applicant") {
                await axios.post('http://localhost:4000/api/users', {
                    name: nameSplitted[0],
                    lastname: nameSplitted[1] ? nameSplitted[1] : "",
                    email: email,
                    password_hash: password,
                    role: role,
                    num: num,
                });
                setSuccess("Account created successfully!");
            } else {
                await axios.post('http://localhost:4000/api/compagnies', {
                    name: name,
                    password_hash: password,
                    role: role,
                    approved: false,
                    email: email,
                    description: description,
                    siret: siret,
                    location: location,
                });
                setSuccess("Company account created! Waiting for admin approval.");
            }
        } catch (err) {
            console.log("Error when posting data: ", err.response);
            setMessage("Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
                        <h1 className="text-3xl font-bold text-white text-center">Join Our Platform</h1>
                        <p className="text-blue-100 text-center mt-2">Create your account to get started</p>
                    </div>

                    <div className="p-8">
                        {!userType ? (
                            <div className="text-center">
                                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Choose Your Account Type</h2>
                                <p className="text-gray-600 mb-8">Select the option that best describes you</p>
                                
                                <div className="grid md:grid-cols-2 gap-6">
                                    <button
                                        onClick={() => setUserType("enterprise")}
                                        className="group p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <FontAwesomeIcon icon={faBuilding} className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Company</h3>
                                        <p className="text-gray-600 text-sm">Post jobs and find talented candidates</p>
                                    </button>
                                    
                                    <button
                                        onClick={() => setUserType("applicant")}
                                        className="group p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <FontAwesomeIcon icon={faUser} className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Job Seeker</h3>
                                        <p className="text-gray-600 text-sm">Find your dream job opportunity</p>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-semibold text-gray-900">
                                        {userType === "enterprise" ? "Company Registration" : "Job Seeker Registration"}
                                    </h2>
                                    <button
                                        onClick={() => setUserType("")}
                                        className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                                    >
                                        Change Type
                                    </button>
                                </div>

                                <form onSubmit={onSubmitButton} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                {userType === "enterprise" ? "Company Name" : "Full Name"}
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <FontAwesomeIcon icon={userType === "enterprise" ? faBuilding : faUser} className="h-5 w-5 text-gray-400" />
                                                </div>
                                                <input
                                                    type="text"
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                    placeholder={userType === "enterprise" ? "Enter company name" : "Enter your full name"}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <FontAwesomeIcon icon={faEnvelope} className="h-5 w-5 text-gray-400" />
                                                </div>
                                                <input
                                                    type="email"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                    placeholder="Enter your email"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <FontAwesomeIcon icon={faLock} className="h-5 w-5 text-gray-400" />
                                                </div>
                                                <input
                                                    type="password"
                                                    value={password}
                                                    onChange={(e) => setPassword(e.target.value)}
                                                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                    placeholder="Enter password"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <FontAwesomeIcon icon={faLock} className="h-5 w-5 text-gray-400" />
                                                </div>
                                                <input
                                                    type="password"
                                                    value={confirmPassword}
                                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                    placeholder="Confirm password"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {userType === "enterprise" ? (
                                        <>
                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">SIRET Number</label>
                                                    <div className="relative">
                                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                            <FontAwesomeIcon icon={faIdCard} className="h-5 w-5 text-gray-400" />
                                                        </div>
                                                        <input
                                                            type="text"
                                                            value={siret}
                                                            onChange={(e) => setSiret(e.target.value)}
                                                            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                            placeholder="Enter SIRET number"
                                                        />
                                                    </div>
                                                </div>

                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                                                    <div className="relative">
                                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                            <FontAwesomeIcon icon={faMapMarkerAlt} className="h-5 w-5 text-gray-400" />
                                                        </div>
                                                        <input
                                                            type="text"
                                                            value={location}
                                                            onChange={(e) => setLocation(e.target.value)}
                                                            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                            placeholder="Enter company location"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Company Description</label>
                                                <textarea
                                                    value={description}
                                                    onChange={(e) => setDescription(e.target.value)}
                                                    rows="4"
                                                    className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                    placeholder="Tell us about your company..."
                                                />
                                            </div>

                                            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                                                <div className="flex items-start">
                                                    <FontAwesomeIcon icon={faExclamationTriangle} className="h-5 w-5 text-amber-400 mt-0.5 mr-3" />
                                                    <div>
                                                        <h4 className="text-sm font-medium text-amber-800">Admin Approval Required</h4>
                                                        <p className="text-sm text-amber-700 mt-1">
                                                            Company accounts require admin approval before you can post jobs. 
                                                            Please provide accurate information to expedite the process.
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    ) : (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <FontAwesomeIcon icon={faPhone} className="h-5 w-5 text-gray-400" />
                                                </div>
                                                <input
                                                    type="tel"
                                                    value={num}
                                                    onChange={(e) => setNum(e.target.value)}
                                                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                    placeholder="Enter your phone number"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        {loading ? "Creating Account..." : "Create Account"}
                                    </button>
                                </form>
                            </div>
                        )}

                        {message && (
                            <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
                                <div className="flex items-center">
                                    <FontAwesomeIcon icon={faExclamationTriangle} className="h-5 w-5 text-red-400 mr-2" />
                                    <p className="text-sm text-red-800">{message}</p>
                                </div>
                            </div>
                        )}

                        {success && (
                            <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
                                <div className="flex items-center">
                                    <FontAwesomeIcon icon={faCheckCircle} className="h-5 w-5 text-green-400 mr-2" />
                                    <p className="text-sm text-green-800">{success}</p>
                                </div>
                            </div>
                        )}

                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-600">
                                Already have an account?{" "}
                                <a href="/signin" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                                    Sign in here
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )

}

export default Register;







