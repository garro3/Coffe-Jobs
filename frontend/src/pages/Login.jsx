import { useEffect, useState } from "react";
import Register from "../components/Register";
import SignIn from "../components/SignIn";
import axios from 'axios';
import { Navigate } from "react-router-dom";

axios.defaults.withCredentials = true;

const Login = () => {
    const [infos, setInfos] = useState("");

    useEffect(() => {
        const getUserInfo = async () => {
            try {
                const response = await axios.get("http://localhost:4000/api/users/getInfos");
                // const checkCookie = await axios.get("http://localhost:4000/api/users/checkAuth");
                console.log(response)
                setInfos(response.data)
            } catch (err) {
                console.log("Error when getting data from user : ", err)
            }
        }
        getUserInfo();
    }, [])



    return (
        <div>
            {!infos ? (
                <div>
                    {/* Moment de choisir */}
                    <div className="p-4 flex flex-col justify-center items-center mt-4">
                        <div className="text-center">
                            <h1 className="text-4xl font-bold mb-8">Sign-In to our site!</h1>
                            <h2 className="text-3xl font-semibold">Welcome back!</h2>
                        </div>

                    </div>
                    <SignIn />
                </div>
            ) : <Navigate to="/searchjob" />}
        </div>
    )
}
export default Login;