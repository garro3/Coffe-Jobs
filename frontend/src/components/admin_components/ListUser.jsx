import axios from "axios"
import { useEffect, useState } from "react"

axios.defaults.withCredentials = true;

const ListUser = () => {

    const [users, setUsers] = useState([]);
    const [companies, setCompanies] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const [newUser, setNewUser] = useState("");
    const [newRole, setNewRole] = useState("");
    const [message, setMessage] = useState("");

    const [page, setPage] = useState(1);
    const perPage = 8;
    const totalPages = Math.max(1, Math.ceil(users.length / perPage));
    const paginatedUsers = users.slice((page - 1) * perPage, page * perPage);

    useEffect(() => {
        const getAllUsers = async () => {
            try {
                const response = await axios.get("http://localhost:4000/api/users")
                const data = response.data
                const usersArray = Array.isArray(data) ? data : (data.rows || [])
                setUsers(usersArray)
            } catch (err) {
                console.log(err)
            }
        }
        getAllUsers()

        const getAllCompanies = async () => {
            try {
                const response = await axios.get(`http://localhost:4000/api/compagnies`);
                setCompanies(response.data)
            } catch (err) {
                console.log(err)
            }
        }
        getAllCompanies();

    }, [])

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:4000/api/users/${id}`)
            window.location.reload()
        } catch (err) {
            console.log(err)
        }
    }

    const handleEdit = async (id) => {
        try {
            const response = await axios.get(`http://localhost:4000/api/users/${id}`)
            setCurrentUser(response.data)
        } catch (err) {
            console.log(err)
        }
    }

    const sendChange = async (id) => {
        if (newUser === "") {
            return;
        }

        try {
            const response = await axios({
                method: "put",
                url: `http://localhost:4000/api/users/${id}`,
                data: {
                    name: newUser,
                    role: newRole,
                }
            })
            setMessage(response.data.message)

        } catch (err) {
            setMessage(err.message)
            console.log(err)
        }
    }


    return (
        <div>
            <h1 className="text-center text-3xl mt-8 font-bold">List of Users</h1>
            <h3 className="text-center italic mb-4">manage of all the users</h3>
            <div className="mx-4 grid grid-cols-2 gap-6">

                <div className="gap-4 grid grid-cols-2">

                    {paginatedUsers && paginatedUsers.map((item, key) => {
                        return (

                            <div className="bg-white shadow-lg border border-zinc-200 rounded p-4 flex flex-col" key={key}>
                                <h1 className="font-bold">{item.name}</h1>
                                <h3 className="text-zinc-600">{item.role}</h3>
                                <div className="mt-6 flex gap-2 text-white justify-end">
                                    <button className="bg-green-600/90 px-6 py-2 rounded" onClick={() => handleEdit(item.id)}>Edit</button>
                                    <button className="bg-red-700/90 px-6 py-2 rounded" onClick={() => handleDelete(item.id)}>Delete</button>
                                </div>
                            </div>

                        )
                    })}

                </div>


                {currentUser && (
                    <div className="bg-white shadow-xl border border-zinc-200 rounded p-8">
                        <div className="flex gap-4 justify-between">
                            <div className="flex justify-center gap-4">
                                <img src="/user.png" alt="user profile" className="rounded-full w-24 border" />
                                <div className="flex flex-col justify-center">
                                    <h1 className="font-bold text-xl">{currentUser?.name || ""}</h1>
                                    <h2>{currentUser?.email || ""}</h2>
                                    <h3>Member since 2025</h3>
                                </div>
                            </div>
                            <div className="flex items-center">
                                <div className="bg-red-800/80 border border-red-800 text-white font-bold px-2 rounded">{currentUser?.role || ""}</div>
                            </div>

                        </div>
                        <div className="bg-zinc-400 h-0.5 rounded-xl mt-4 mb-6"></div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h1 className="font-bold">Change the username</h1>
                                <input type="text" id="first_name" onChange={(e) => setNewUser(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder={currentUser?.name || ""} required />
                            </div>
                            <div>
                                <h1 className="font-bold">Change the role</h1>
                                <select id="countries" onChange={(e) => setNewRole(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5">
                                    <option selected>Applicant</option>
                                    <option value="admin">Administrator</option>
                                    <option value="recrutor">Recrutor</option>
                                </select>
                            </div>
                        </div>

                        <div className="overflow-auto h-76">
                            {currentUser.role !== "recrutor" && <h1 className="text-xl font-semibold mt-4">List of applications</h1>}
                            {currentUser.applications.map((item, key) => {
                                const applications = item.job;
                                const company = companies.find(c => c.id === applications?.company_id);
                                console.log(item);
                                return (
                                    <div key={key} className="">

                                        <div className="bg-white shadow-sm border border-zinc-950/30 rounded p-4 mt-2">
                                            <h2 className="font-semibold">{company.name}</h2>
                                            <h3 className="">{company.location}</h3>
                                            <p>Message: <span className="italic">{item.message}</span></p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        <div className="mt-4 flex justify-between">
                            <p className="flex items-center">{message}</p>
                            <button className="rounded bg-green-600 text-white px-4 py-2 font-semibold" onClick={() => sendChange(currentUser?.id)}>Change information</button>
                        </div>
                    </div>
                )}





            </div>
            <div className="grid grid-cols-2">
                <div className="flex justify-center mt-8">
                    <div className="flex">
                        <a href="#" className="flex items-center justify-center px-3 h-8 me-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700" onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={page === 1}>
                            <svg className="w-3.5 h-3.5 me-2 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5H1m0 0 4 4M1 5l4-4" />
                            </svg>
                            Previous
                        </a>
                        <a href="#" className="flex items-center justify-center px-3 h-8 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700" 
                        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}>
                            Next
                            <svg className="w-3.5 h-3.5 ms-2 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 5h12m0 0L9 1m4 4L9 9" />
                            </svg>
                        </a>
                    </div>

                </div>
            </div>
        </div>
    )
}
export default ListUser;