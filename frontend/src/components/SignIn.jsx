import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCheck, faCircleExclamation } from '@fortawesome/free-solid-svg-icons';
import axios from "axios";
import { useState } from "react";

const SignIn = () => {

    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState("");

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    const onSubmitButton = async (event) => {
        event.preventDefault();
        setMessage("")
        setSuccess("")
        if (!email || !password) {
            setMessage("Please fill properly the labels.")
            return;
        }
        try {
            // Utilise la route unifiée
            const response = await axios.post('http://localhost:4000/api/users/unified-login', {
                email: email,
                password: password,
            })
            
            if (response.data.message === "Connexion etablished") {
                setSuccess(`Connexion established! Welcome ${response.data.type}. Redirecting...`)
                setTimeout(() => window.location.reload(), 2000);
            }
        } catch (err) {
            console.log("Error when posting data: ", err.response)
            setMessage(err.response?.data?.message || "Connection failed");
        }
    }
    return (

        <div className="mt-26">
            {/* Enterprise */}
            <div className="mt-6">
                <form className="max-w-md mx-auto" onSubmit={onSubmitButton}>
                    <div className="relative z-0 w-full mb-5 group">
                        <input type="email" name="floating_email" id="floating_email" className="block py-2.5 px-0 w-full text-sm  bg-transparent border-0 border-b-2 border-gray-300 appearance-none  dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " onChange={(e) => setEmail(e.target.value)} required />
                        <label htmlFor="floating_email" className="peer-focus:font-medium absolute text-sm  dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email address</label>
                    </div>
                    <div className="relative z-0 w-full mb-5 group">
                        <input type="password" name="floating_password" id="floating_password" className="block py-2.5 px-0 w-full text-sm  bg-transparent border-0 border-b-2 border-gray-300 appearance-none  dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " onChange={(e) => setPassword(e.target.value)} required />
                        <label htmlFor="floating_password" className="peer-focus:font-medium absolute text-sm  dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Password</label>
                    </div>

                    <button type="submit" className="text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:outline-none focus:ring-purple-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-blue-800">Connexion</button>
                </form>
                {message && (
                    <div className="bg-red-200 mt-8 p-4 w-[20%] mx-auto rounded-lg border border-red-500/20 flex items-center justify-center gap-2">
                        <FontAwesomeIcon icon={faCircleExclamation} color="red" />
                        <p className="text-red-700 font-semibold text-center">{message}</p>
                    </div>
                )}
                {success && (
                    <div className="bg-green-200 mt-8 p-4 w-[20%] mx-auto rounded-lg border border-green-500/20 flex items-center justify-center gap-2">
                        <FontAwesomeIcon icon={faUserCheck} color="green" />
                        <p className="text-green-700 font-semibold text-center">{success}</p>
                    </div>
                )}

            </div>

        </div>
    )

}

export default SignIn;