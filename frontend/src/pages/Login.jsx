import { useState } from "react";
import Register from "../components/Register";
import SignIn from "../components/SignIn";
import axios from 'axios';

axios.defaults.withCredentials = true;

const Login = () => {
    const [infos, setInfos] = useState("");
    const [auth, setAuth] = useState("")
    const getUserInfo = async () => {
        try {

            const response = await axios.get("http://localhost:4000/api/users/getInfos");
            const checkCookie = await axios.get("http://localhost:4000/api/users/checkAuth");
            console.log(response)
            setInfos(response.data)
            setAuth(checkCookie.data)
        }catch(err){
            console.log("Error when getting data from user : ", err)
        }
    }

    const clearSession = async () => {
        try{
            const response = await axios.post("http://localhost:4000/api/users/logout")
            console.log(response.data.message)
        }catch(err){
            console.log("Error when clearing session: ", err)
        }
    }


    return (
        <div>
            <Register />
            <SignIn />
            <button onClick={getUserInfo}>GetInfos of user</button>
            {infos && <p>{infos.name} / {infos.role} / {auth.message}</p>}
            <button onClick={clearSession}>Clear session</button>
        </div>
    )
}
export default Login;