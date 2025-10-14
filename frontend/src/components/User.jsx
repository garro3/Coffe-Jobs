// panel Utilisateur
const User = () => {

    return (
        <div>
            <div class="bg-zinc-100 h-screen items-center justify-center flex">
                <div class="bg-zinc-300 h-[80%] w-[500px] flex justify-center">
                    <button class=" bg-purple-400 rounded-full w-60 h-60 mt-14  "></button>
                </div>
                <div class="bg-zinc-100 h-screen items-center justify-center flex">
                    <div class="bg-zinc-200 h-[80%] w-[900px] flex-col flex items-center">
                        <a class="  mb-20 font-bold text-6xl">Change your informations</a>
                        <div class="flex gap-30 mb-5">
                            <div>
                                <a class="text-5xl flex flex-col">First Name</a>
                                <input type="text" placeholder="Search" class=" bg-amber-50 w-60 h-15 rounded-lg " />
                            </div>
                            <div>
                                <a class="  text-5xl flex flex-col">Last Name</a>
                                <input type="text" placeholder="Search" class=" bg-amber-50 w-60 h-15 rounded-lg " />
                            </div>
                        </div>
                        <div class="flex gap-30">
                            <div>
                            <a class="   text-5xl flex flex-col">Password</a>
                            <input type="text" placeholder="Search" class=" bg-amber-50 w-60 h-10 rounded-lg " />
                        </div>
                        <div>
                            <button class=" bg-green-400 square-full w-60 h-10 mt-12 rounded-2xl font-bold text-2xl text-white  ">Change</button>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

};
export default User;
