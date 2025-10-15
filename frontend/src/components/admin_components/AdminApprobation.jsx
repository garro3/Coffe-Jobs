const AdminApprobation = () => {


    return(

        <div>
            <h1 className="text-center text-3xl mt-8 font-bold">Approbe enterprises</h1>
            <h3 className="text-center italic mb-4">accept and refuse here</h3>
            <div className="grid grid-cols-3 px-4 gap-4">

                {/* pending approval */}
                <div className="bg-white shadow-lg border border-zinc-200/40 p-4">
                    <h1 className="text-center font-bold">Pending approbation</h1>
                    <div className="bg-zinc-200 rounded h-0.5 my-4"></div>
                </div>

                {/* approbated */}
                <div className="bg-white shadow-lg border border-zinc-200/40 p-4">
                    <h1 className="text-center font-bold">Accepted</h1>
                    <div className="bg-zinc-200 rounded h-0.5 my-4"></div>
                </div>

                {/* refused */}
                <div className="bg-white shadow-lg border border-zinc-200/40 p-4">
                    <h1 className="text-center font-bold">Refused</h1>
                    <div className="bg-zinc-200 rounded h-0.5 my-4"></div>
                </div>
            </div>
        </div>
    )
}

export default AdminApprobation;