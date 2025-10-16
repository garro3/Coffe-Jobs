import axios from "axios";
import { useState } from "react";

const Register = ({ onRegistrationSuccess }) => {

    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState("");

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [num, setNum] = useState("");

    

    const onSubmitButton = async (event) => {
        event.preventDefault();
        setMessage("")
        setSuccess("")
        
        if(!name || !email || !password || !num){
            setMessage("Please fill properly the labels.")
            return;
        }
        try {
            // 1. Créer le compte
            await axios.post('http://localhost:4000/api/users', {
                name: name,
                email: email,
                password_hash: password,
                role: "applicant",
                num: num,
            })
            
            // 2. Se connecter automatiquement après inscription
            await axios.post('http://localhost:4000/api/users/login', {
                email: email,
                password: password,
            }, { withCredentials: true })
            
            setSuccess("Account created and logged in successfully!")
            
            // 3. Notifier le parent que l'inscription est réussie
            if (onRegistrationSuccess) {
                onRegistrationSuccess();
            }
            
        }catch(err){
            console.log("Error when posting data: ", err.response)
            setMessage(err.response?.data?.message || "An error occurred");
        }
    }
    return (
        <div className="w-full">
            <div className="bg-white rounded-lg p-6 border border-zinc-200">
                <h2 className="text-2xl font-bold text-zinc-800 mb-2 text-center">Create Your Account</h2>
                <p className="text-sm text-zinc-600 text-center mb-6">Join us to start your application</p>
                
                <form className="space-y-4" onSubmit={onSubmitButton}>
                    {/* Email */}
                    <div>
                        <label htmlFor="floating_email" className="block text-sm font-semibold text-zinc-700 mb-2">
                            Email Address
                        </label>
                        <input 
                            type="email" 
                            name="floating_email" 
                            id="floating_email" 
                            className="w-full bg-white border-2 border-zinc-200 rounded-lg py-2.5 px-4 text-zinc-700 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200" 
                            placeholder="your.email@example.com" 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="floating_password" className="block text-sm font-semibold text-zinc-700 mb-2">
                            Password
                        </label>
                        <input 
                            type="password" 
                            name="floating_password" 
                            id="floating_password" 
                            className="w-full bg-white border-2 border-zinc-200 rounded-lg py-2.5 px-4 text-zinc-700 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200" 
                            placeholder="••••••••" 
                            required 
                        />
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label htmlFor="floating_repeat_password" className="block text-sm font-semibold text-zinc-700 mb-2">
                            Confirm Password
                        </label>
                        <input 
                            type="password" 
                            name="repeat_password" 
                            id="floating_repeat_password" 
                            className="w-full bg-white border-2 border-zinc-200 rounded-lg py-2.5 px-4 text-zinc-700 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200" 
                            placeholder="••••••••" 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                        />
                    </div>

                    {/* Name Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="floating_first_name" className="block text-sm font-semibold text-zinc-700 mb-2">
                                First Name
                            </label>
                            <input 
                                type="text" 
                                name="floating_first_name" 
                                id="floating_first_name" 
                                className="w-full bg-white border-2 border-zinc-200 rounded-lg py-2.5 px-4 text-zinc-700 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200" 
                                placeholder="John" 
                                onChange={(e) => setName(e.target.value)} 
                                required 
                            />
                        </div>
                        <div>
                            <label htmlFor="floating_last_name" className="block text-sm font-semibold text-zinc-700 mb-2">
                                Last Name
                            </label>
                            <input 
                                type="text" 
                                name="floating_last_name" 
                                id="floating_last_name" 
                                className="w-full bg-white border-2 border-zinc-200 rounded-lg py-2.5 px-4 text-zinc-700 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200" 
                                placeholder="Doe" 
                                required 
                            />
                        </div>
                    </div>

                    {/* Phone Number */}
                    <div>
                        <label htmlFor="floating_phone" className="block text-sm font-semibold text-zinc-700 mb-2">
                            Phone Number
                        </label>
                        <input 
                            type="tel" 
                            name="floating_phone" 
                            id="floating_phone" 
                            className="w-full bg-white border-2 border-zinc-200 rounded-lg py-2.5 px-4 text-zinc-700 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200" 
                            placeholder="123-456-7890" 
                            onChange={(e) => setNum(e.target.value)} 
                            required 
                        />
                    </div>

                    {/* Messages */}
                    {message && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded">
                            <div className="flex items-center">
                                <svg className="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-red-700 text-sm font-medium">{message}</span>
                            </div>
                        </div>
                    )}
                    
                    {success && (
                        <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded">
                            <div className="flex items-center">
                                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-green-700 text-sm font-medium">{success}</span>
                            </div>
                        </div>
                    )}

                    {/* Submit Button */}
                    <button 
                        type="submit" 
                        className="w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                        </svg>
                        Create Account
                    </button>
                </form>
            </div>
        </div>
    )

}

export default Register;