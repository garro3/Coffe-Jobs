import axios from "axios";
import { useState } from "react";

const CreateUser = () => {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("applicant");
    const [num, setNum] = useState("");
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const createUser = async () => {
        // Field validation
        if (!firstName.trim() || !lastName.trim() || !email.trim() || !role || !password.trim() || !num.trim()) {
            setMessage("Please fill in all required fields");
            setTimeout(() => setMessage(""), 5000);
            return;
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setMessage("Please enter a valid email address");
            setTimeout(() => setMessage(""), 5000);
            return;
        }

        // Password validation
        if (password.length < 6) {
            setMessage("Password must contain at least 6 characters");
            setTimeout(() => setMessage(""), 5000);
            return;
        }

        setIsLoading(true);
        setMessage("");

        try {
            await axios.post("http://localhost:4000/api/users", {
                name: firstName.trim() + " " + lastName.trim(),
                email: email.trim(),
                password_hash: password,
                role: role,
                num: num.trim(),
            });
            
            setMessage("User created successfully!");
            
            // Reset form
            setFirstName("");
            setLastName("");
            setEmail("");
            setPassword("");
            setRole("applicant");
            setNum("");
            
            setTimeout(() => setMessage(""), 5000);
        } catch (err) {
            console.log(err);
            setMessage(err.response?.data?.message || "Error creating user");
            setTimeout(() => setMessage(""), 5000);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 lg:p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Create User</h1>
                <p className="text-gray-600 text-sm lg:text-base">Add a new user to the platform</p>
            </div>

            {/* Alert Messages */}
            {message && (
                <div className={`mb-6 p-4 rounded-lg border ${
                    message.includes('successfully') 
                        ? 'bg-green-50 border-green-200 text-green-800' 
                        : 'bg-red-50 border-red-200 text-red-800'
                }`}>
                    <div className="flex items-center">
                        <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            {message.includes('successfully') ? (
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            ) : (
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            )}
                        </svg>
                        {message}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Form Section */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-4 lg:p-6 border-b border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-900">User Information</h2>
                            <p className="text-sm text-gray-600 mt-1">Fill in the new user's information</p>
                        </div>
                        
                        <div className="p-4 lg:p-6">
                            <form className="space-y-6">
                                {/* Name Fields */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            First Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={firstName}
                                            onChange={(e) => setFirstName(e.target.value)}
                                            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                            placeholder="Enter first name"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Last Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={lastName}
                                            onChange={(e) => setLastName(e.target.value)}
                                            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                            placeholder="Enter last name"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email Address <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                        placeholder="name@example.com"
                                        required
                                    />
                                </div>

                                {/* Password */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Password <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                        placeholder="Minimum 6 characters"
                                        required
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Password must contain at least 6 characters</p>
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone Number <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        value={num}
                                        onChange={(e) => setNum(e.target.value)}
                                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                        placeholder="+33 1 23 45 67 89"
                                        required
                                    />
                                </div>

                                {/* Role */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Role <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                        required
                                    >
                                        <option value="applicant">Applicant</option>
                                        <option value="recrutor">Recruiter</option>
                                        <option value="admin">Administrator</option>
                                    </select>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {role === 'admin' && 'Full access to all features'}
                                        {role === 'recrutor' && 'Can publish jobs and manage applications'}
                                        {role === 'applicant' && 'Can apply to job offers'}
                                    </p>
                                </div>

                                {/* Submit Button */}
                                <div className="pt-4">
                                    <button
                                        type="button"
                                        onClick={createUser}
                                        disabled={isLoading}
                                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-4 rounded-lg transition-colors disabled:cursor-not-allowed flex items-center justify-center"
                                    >
                                        {isLoading ? (
                                            <>
                                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Creating...
                                            </>
                                        ) : (
                                            <>
                                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                                </svg>
                                                Create User
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Preview Section */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden sticky top-4">
                        <div className="p-4 lg:p-6 border-b border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-900">Preview</h2>
                            <p className="text-sm text-gray-600 mt-1">User profile preview</p>
                        </div>
                        
                        <div className="p-4 lg:p-6">
                            {/* User Avatar and Info */}
                            <div className="text-center mb-6">
                                <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                                    <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <h3 className="font-semibold text-gray-900 text-lg">
                                    {firstName || lastName ? `${firstName} ${lastName}` : 'First Last'}
                                </h3>
                                <p className="text-gray-600 text-sm">{email || 'email@example.com'}</p>
                                <p className="text-gray-500 text-xs mt-1">{num || 'Phone number'}</p>
                            </div>

                            {/* Role Badge */}
                            <div className="mb-6">
                                <div className="text-center">
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                                        role === 'admin' ? 'bg-red-100 text-red-800' :
                                        role === 'recrutor' ? 'bg-purple-100 text-purple-800' :
                                        'bg-green-100 text-green-800'
                                    }`}>
                                        {role === 'admin' ? 'Administrator' : 
                                         role === 'recrutor' ? 'Recruiter' : 'Applicant'}
                                    </span>
                                </div>
                            </div>

                            {/* User Details */}
                            <div className="space-y-3">
                                <div className="bg-gray-50 rounded-lg p-3">
                                    <div className="text-xs text-gray-500 mb-1">Status</div>
                                    <div className="flex items-center">
                                        <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                                        <span className="text-sm text-gray-700">New account</span>
                                    </div>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-3">
                                    <div className="text-xs text-gray-500 mb-1">Creation date</div>
                                    <div className="text-sm text-gray-700">Today</div>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-3">
                                    <div className="text-xs text-gray-500 mb-1">Permissions</div>
                                    <div className="text-sm text-gray-700">
                                        {role === 'admin' ? 'All permissions' : 
                                         role === 'recrutor' ? 'Job management' : 'Apply to jobs'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CreateUser;