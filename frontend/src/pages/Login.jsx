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
                    
                    <SignIn />
                </div>
            ) : <Navigate to="/searchjob" />}
        </div>
    )
}
export default Login;