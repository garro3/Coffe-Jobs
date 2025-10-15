import axios from "axios";
import { useEffect } from "react";
import { useState } from "react"

const AdminApprobation = () => {

    const [compagnies, setCompagnies] = useState([]);
    useEffect(() => {
        const getAllCompany = async () => {
            try {
                const response = await axios.get("http://localhost:4000/api/compagnies")
                setCompagnies(response.data);
            } catch (err) {
                console.log(err)
            }
        }
        getAllCompany()
    }, [])

    const handleUpdate = async (id, approveState) => {
        try{
            await axios.put(`http://localhost:4000/api/compagnies/${id}`, {
                approved: approveState,
            })
        }catch(err){
            console.log(err)
        }
    }

    const handleDelete = async (id) => {
        try{
            await axios.delete(`http://localhost:4000/api/compagnies/${id}`)
        }catch(err){
            console.log(err)
        }
    }

    console.log(compagnies)

    return (

        <div>
            <h1 className="text-center text-3xl mt-8 font-bold">Approbe enterprises</h1>
            <h3 className="text-center italic mb-4">accept and refuse here</h3>
            <div className="grid grid-cols-2 px-4 gap-4">

                {/* pending approval */}
                <div className="bg-white shadow-lg border border-zinc-200/40 p-4">
                    <h1 className="text-center font-bold bg-zinc-100 border border-zinc-200 rounded mb-4">Pending approbation</h1>
                    {compagnies.map((item, key) => {
                        return (
                            <div key={key} className="gap-4">
                                {!item.approved && (
                                    <div className="p-4 border border-zinc-200 rounded" >
                                        <h1 className="font-bold">{item.name} <span className="font-normal text-sm text-zinc-700">- {item.location}</span></h1>
                                        <h2>{item.siret || "No siret provided"}</h2>
                                        <h2>{item.email || "No email provided"}</h2>
                                        <h2>{item.description || "No description provided"}</h2>
                                        <div className="flex justify-between mt-2">
                                            <button className="px-2 bg-zinc-200 border border-zinc-300 rounded">Send a message</button>
                                            <div className="flex gap-2">
                                                <button className="bg-red-700 text-white font-bold rounded px-2" onClick={() => handleDelete(item.id)}>Refuse <span className="text-sm font-normal">(delete)</span></button>
                                                <button className="px-2 bg-green-700 border border-green-600 text-white rounded font-bold" onClick={() => handleUpdate(item.id, true)}>Accept</button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>

                {/* approbated */}
                <div className="bg-white shadow-lg border border-zinc-200/40 p-4">
                    <h1 className="text-center font-bold bg-green-700 border border-green-100 rounded mb-4 text-white">Approved</h1>
                    {compagnies.map((item, key) => {
                        return (
                            <div key={key}>
                                {item.approved && (
                                    <div className="p-4 border border-zinc-200 rounded" >
                                        <h1 className="font-bold">{item.name} <span className="font-normal text-sm text-zinc-700">- {item.location}</span></h1>
                                        <h2>{item.siret || "No siret provided"}</h2>
                                        <h2>{item.email || "No email provided"}</h2>
                                        <h2>{item.description || "No description provided"}</h2>
                                        <div className="flex justify-between mt-2">
                                            <button className="px-2 bg-zinc-200 border border-zinc-300 rounded">Send a message</button>
                                            <div className="flex gap-2">
                                                <button className="px-2 bg-orange-700 border border-orange-600 text-white rounded font-bold" onClick={() => handleUpdate(item.id, false)}>Unapprove</button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default AdminApprobation;