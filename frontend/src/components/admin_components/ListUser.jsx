import axios from "axios"
import { useEffect, useState } from "react"

axios.defaults.withCredentials = true;

const ListUser = () => {

    const [users, setUsers] = useState()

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

    return (
        <div className="m-10 flex gap-6 w-screen">
            <div className="grid grid-cols-6 gap-4">

                {users && users.map((item, key) => {
                    return (

                        <div className="bg-zinc-100 border border-zinc-500/20 rounded p-4 flex flex-col" key={key}>
                            <h1 className="font-bold">{item.name}</h1>
                            <h3 className="text-zinc-600">{item.role}</h3>
                            <div className="mt-6 flex gap-2 text-white justify-end">
                                <button className="bg-green-600/90 px-6 py-2 rounded">Edit</button>
                                <button className="bg-red-700/90 px-6 py-2 rounded" onClick={() => handleDelete(item.id)}>Delete</button>
                            </div>
                        </div>

                    )
                })}
            </div>
            

        </div>
    )
}
export default ListUser;