import React, { useEffect } from "react";
import axios from "axios";

const Companie = () => {

    useEffect(() => {
        const getInfos = async () => {
            try {
                const response = await axios.get("http://localhost:4000/api/companies/getCompanie");
                console.log(response.data);
                return response.data;
                
            } catch (err) {
                console.log(err);
            }
        };
        getInfos();
    }, []);

    return (
        <div>
            
            <h1>Companie panel</h1>
        
        
        
        </div>
         
    )
}

export default Companie;
