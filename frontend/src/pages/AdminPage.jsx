import { useState } from "react";
import ListUser from "../components/admin_components/ListUser";

const AdminPage = () => {
    const [choose, setChoose] = useState("");
    return (
        <div>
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
                            <li>Create user</li>
                        </ul>

                        <h1 className="font-bold text-xl mt-8">Manage enterprise</h1>
                        <ul className="ml-2 mt-2">
                            <li>List of enterprise</li>
                            <li>Approve enterprise</li>
                            <li>Create enterprise</li>
                        </ul>
                    </div>

                </div>

                {choose == "" && (
                    <div className="col-span-4">
                        <div className="h-screen flex flex-col justify-center items-center">
                            <h1 className="text-7xl">Welcome on the Admin Page!</h1>
                            <h3 className="italic text-3xl">Manage whatever you want</h3>
                        </div>
                    </div>
                )}
                {choose == "list_user" && (
                    <div className="col-span-4">
                        <ListUser />
                    </div>
                    
                )}
            </div>
        </div>
    )
}
export default AdminPage;