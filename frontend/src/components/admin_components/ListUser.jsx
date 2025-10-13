import axios from "axios"
import { useEffect, useState } from "react"

axios.defaults.withCredentials = true;

const ListUser = () => {

    const [users, setUsers] = useState()
    const [currentUser, setCurrentUser] = useState();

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
        try{
            const response = await axios.get(`http://localhost:4000/api/users/${id}`)
            setCurrentUser(response.data)
        }catch(err){
            console.log(err)
        }
    }

    return (
        <div>
            <h1 className="text-center text-3xl mt-8 font-bold">List of Users</h1>
            <h3 className="text-center italic mb-4">manage of all the users</h3>
            <div className="mx-4 grid grid-cols-2 gap-6">

                <div className="gap-4 grid grid-cols-2">

                    {users && users.map((item, key) => {
                        return (

                            <div className="bg-zinc-100 border border-zinc-500/20 rounded p-4 flex flex-col" key={key}>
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
                <div className="bg-zinc-100 border border-zinc-500/20 rounded p-8">
                    <div className="flex gap-4 justify-between">
                        <div className="flex justify-center gap-4">
                            <img src="/user.png" alt="user profile" className="rounded-full w-24 border" />
                            <div className="flex flex-col justify-center">
                                <h1 className="font-bold text-xl">{currentUser.name}</h1>
                                <h2>{currentUser.email}</h2>
                                <h3>Member since 2025</h3>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <div className="bg-red-800/80 border border-red-800 text-white font-bold px-2 rounded">{currentUser.role}</div>
                        </div>

                    </div>
                    <div className="bg-zinc-400 h-0.5 rounded-xl mt-4 mb-6"></div>
                    <div className="grid grid-cols-2">
                        <div>
                            <h1 className="font-bold">Change the username</h1>
                            <input type="text" name="username" />
                        </div>
                        <div>
                            <h1 className="font-bold">Change the role</h1>
                            <input type="text" name="username" />
                        </div>
                    </div>
                    <div>
                        <h1 className="font-bold">List of applications</h1>
                    </div>
                </div>



            </div>
        </div>
    )
}
export default ListUser;