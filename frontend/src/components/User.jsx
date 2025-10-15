import { useState, useEffect } from 'react';

import axios from 'axios';


const User = () => {
    const [currentUser, setCurrentUser] = useState()



    useEffect(() => {
        const getInfos = async () => {
            try {
                const response = await axios.get("http://localhost:4000/api/users/getInfos", { withCredentials: true, });
                console.log("réponse API:", response.data);
                setCurrentUser(response.data)
            } catch (err) {
                console.log(err);
            }
        };
        getInfos();
    }, []);

    console.log("currentUser", currentUser)


    return (
        <div>
            <div class="bg-zinc-100 h-screen items-center justify-center flex">
                <div class="bg-zinc-300 h-[85%] w-[500px] flex-col flex items-center">
                    <button class=" bg-purple-400 rounded-full w-60 h-60  border border-black mt-10 "></button>

                    <div class="flex gap-10 mt-10">
                        <div>
                            <a class="text-2xl flex flex-col"><span>{currentUser?.data.name || "Inconnu"}</span></a>


                        </div>
                        <div>
                            <a class="  text-2xl flex flex-col"> <span>{currentUser?.data.lastName || "Inconnu"}</span></a>


                        </div>
                    </div>

                    <div className="w-full flex flex-col items-start px-4 mt-10">
                        <a className="text-2xl flex flex-col mb-5">
                            Email: {currentUser?.data?.email || "Inconnu"}
                        </a>
                        <a className="text-2xl flex flex-col mb-5">
                            Phone: 0{currentUser?.data?.num || "Inconnu"}
                        </a>
                        <a className="text-2xl flex flex-col mb-5">
                            Role: {currentUser?.data?.role || "Inconnu"}
                        </a>
                    </div>


                    <div class="flex justify-center w-full mt-4">
                        <button class="w-50 h-20 text-4xl flex items-center justify-center">➡️Application </button>
                    </div>
                </div>

                <div class="bg-zinc-100 h-screen items-center justify-center flex">
                    <div class="bg-zinc-100 h-[85%] w-[900px] flex-col flex items-center">
                        <a class="  mb-15 font-bold text-6xl">Change your informations</a>
                        <div class="flex gap-30 mb-5">
                            <div>
                                <a class="text-4xl flex flex-col">First Name</a>
                                <input type="text" placeholder="Search" class=" bg-amber-50 w-60 h-15 rounded-lg " />
                            </div>
                            <div>
                                <a class="  text-4xl flex flex-col">Last Name</a>
                                <input type="text" placeholder="Search" class=" bg-amber-50 w-60 h-15 rounded-lg " />
                            </div>
                        </div>
                        <div class="flex gap-30">
                            <div>
                                <a class="   text-4xl flex flex-col">Password</a>
                                <input type="text" placeholder="Search" class=" bg-amber-50 w-60 h-10 rounded-lg " />
                            </div>
                            <div>
                                <button class=" bg-green-400 square-full w-60 h-10 mt-12 rounded-2xl font-bold text-2xl text-white  ">Change</button>
                            </div>
                        </div>



                        <div className="bg-zinc-100 h-[600px] w-[500px] flex flex-col items-center p-4">
                            <h1 className="mt-2 font-bold text-4xl mb-4">Reception Box</h1>

                            {/* Zone scrollable - hauteur fixe + overflow visible en permanence */}
                            <div
                                className="bg-zinc-300 w-full max-w-[500px] overflow-y-scroll rounded-2xl border border-black h-[300px] p-4"
                                style={{
                                    scrollbarWidth: "none", // Firefox
                                    msOverflowStyle: "none" // IE 10+
                                }}
                            >
                                {Array.from({ length: 15 }).map((_, i) => (
                                    <div
                                        key={i}
                                        className="h-[80px] w-[400px] max-w-full flex-shrink-0 flex items-center justify-center mb-5 rounded-md bg-zinc-100"
                                        style={{ WebkitScrollbar: "none" }} // Chrome/Safari
                                    >
                                        Item {i + 1}
                                    </div>
                                ))}
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

};
export default User;
