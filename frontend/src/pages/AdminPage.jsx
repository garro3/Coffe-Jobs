import { useEffect, useState } from "react";
import axios from "axios";
import ListUser from "../components/admin_components/ListUser";
import CreateUser from "../components/admin_components/CreateUser";
import ListCompanies from "../components/admin_components/ListCompanies";
import AdminApprobation from "../components/admin_components/AdminApprobation";
import UploadImage from "../components/UploadImage";

const AdminPage = () => {
    const [choose, setChoose] = useState("");
    const [currentUser, setCurrentUser] = useState()


    useEffect(() => {
        const getInfos = async () => {
            try {
                const response = await axios.get("http://localhost:4000/api/users/getInfos")
                setCurrentUser(response.data)
            } catch (err) {
                console.log(err)
            }
        }
        getInfos()
    }, [])

    console.log("currentUser", currentUser)

    return (
        <div>
            {currentUser?.data.role === "admin" ? (
                <div className="grid grid-cols-5">
                {/* Panneau gauche */}
                <div className="col-span-1 bg-blue-900/80 h-screen w-full h-screen flex flex-col border-r-3 border-blue-900">
                    <div className="w-full text-center mt-12 text-zinc-50 text-3xl font-bold">
                        <h1>Admin Panel - v1.0.0</h1>
                        <div className="bg-blue-900 h-1 mt-10"></div>
                    </div>
                    <div className="mt-10 ml-10 text-white">
                        <h1 className="font-bold text-xl">Manage user</h1>
                        <ul className="ml-2 mt-2">
                            <li><button className="" onClick={() => setChoose("list_user")}>List of user</button></li>
                            <li><button className="" onClick={() => setChoose("create_user")}>Create user</button></li>
                        </ul>

                        <h1 className="font-bold text-xl mt-8">Manage enterprise</h1>
                        <ul className="ml-2 mt-2">
                            <li><button className="" onClick={() => setChoose("list_enterprise")}>List of enterprise</button></li>
                            <li><button className="" onClick={() => setChoose("admin_approb")}>Approbe enterprise</button></li>
                            <li>Create enterprise</li>
                        </ul>
                    </div>

                </div>

                {choose == "" && (
                    <div className="col-span-4">
                        <div className="h-screen flex flex-col justify-center items-center">
                            <h1 className="text-7xl">Welcome on the Admin Page!</h1>
                            <h3 className="italic text-3xl">Manage whatever you want</h3>
                            <UploadImage />
                        </div>
                    </div>
                )}
                {choose == "list_user" && (
                    <div className="col-span-4">
                        <ListUser />
                    </div>

                )}

                {choose == "create_user" && (
                    <div className="col-span-4">
                        <CreateUser />
                    </div>

                )}

                {choose == "list_enterprise" && (
                    <div className="col-span-4">
                        <ListCompanies />
                    </div>

                )}

                {choose == "admin_approb" && (
                    <div className="col-span-4">
                        <AdminApprobation />
                    </div>

                )}
            </div>
            ) : (
                <div className="flex flex-col justify-center items-center h-screen">
                    <h1 className="text-7xl font-bold text-red-800">Not Authorized</h1>
                    <h2 className="text-3xl">You don't have the permission to see this page.</h2>
                </div>
            )}
            
        </div>
    )
}
export default AdminPage;