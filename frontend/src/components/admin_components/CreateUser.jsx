import axios from "axios";
import { useState } from "react";

const CreateUser = () => {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");
    const [num, setNum] = useState("");
    const [message, setMessage] = useState("")

    const createUser = async () => {
        if (!firstName || !lastName || !email || !role || !password || !num) {
            return;
        }
        try {
            const response = await axios.post("http://localhost:4000/api/users", {
                name: firstName + " " + lastName,
                email: email,
                password_hash: password,
                role: role,
                num: num,
            })
            setMessage(response.data.message)
        } catch (err) {
            console.log(err)
            setMessage(err.message)
        }
    }

    return (
        <div>
            <h1 className="text-center text-3xl mt-8 font-bold">Create an User</h1>
            <h3 className="text-center italic mb-4">feel free to create a user</h3>
            <div className="grid grid-cols-2 px-4 gap-4">
                <div className="bg-white shadow-md p-6 border border-zinc-200/80 rounded">
                    <h1 className="font-bold text-xl text-center">Create a new user</h1>
                    <div className="h-0.5 bg-zinc-200 mt-2 m-4"></div>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col">
                            <h1 className="font-semibold">First Name</h1>
                            <input type="text" id="first_name" onChange={(e) => setFirstName(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
                        </div>
                        <div className="flex flex-col">
                            <h1 className="font-semibold">Last Name</h1>
                            <input type="text" id="last_name" onChange={(e) => setLastName(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
                        </div>
                    </div>
                    <div className="mt-4">
                        <h1 className="font-semibold">Email</h1>
                        <input type="text" id="email" onChange={(e) => setEmail(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
                    </div>
                    <div className="mt-4">
                        <h1 className="font-semibold">Password</h1>
                        <input type="password" id="password" onChange={(e) => setPassword(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
                    </div>
                    <div className="mt-4">
                        <h1 className="font-semibold">Phone</h1>
                        <input type="tel" id="password" onChange={(e) => setNum(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
                    </div>
                    <div className="mt-4">
                        <h1 className="font-semibold">Role</h1>
                        <select id="roles" onChange={(e) => setRole(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5">
                            <option selected>Applicant</option>
                            <option value="admin">Administrator</option>
                            <option value="recrutor">Recrutor</option>
                        </select>
                    </div>
                </div>
                <div className="bg-white shadow-md p-4 border border-zinc-200/80 rounded">
                    <h1 className="font-bold text-xl text-center">Preview</h1>
                    <div className="h-0.5 bg-zinc-200 mt-2 m-4">
                    </div>
                    <div className="flex gap-4">
                        <img src="/user.png" alt="user" className="rounded-full w-24 border" />
                        <div className="flex flex-col justify-center">
                            <h1 className="font-bold">{firstName} {lastName}</h1>
                            <h2>{email}</h2>
                            <h3>{role}</h3>
                        </div>
                    </div>
                </div>

            </div>
            <p className="text-center mt-4 font-bold">{message}</p>
            <div className="flex justify-center items-center mt-8">
                <button className="bg-green-600 text-white px-6 py-2 rounded-xl shadow font-semibold text-3xl" onClick={() => createUser()}>Create user</button>
            </div>
        </div>
    )
}

export default CreateUser;