import axios from "axios";
import { useEffect, useState } from "react";

const CardCompanies = () => {
  const [infos, setInfos] = useState([]);

  useEffect(() => {
    const getInfos = async () => {
      const response = await axios.get("http://localhost:4000/api/compagnies");
      setInfos(response.data);
      console.log(response.data);
    };
    getInfos();
  }, []);

  return (
    <div>
      <h2 className="text-4xl font-bold text-left bg-gradient-to-r from-violet-100 to-purple-300 p-2 rounded-xl ml-50 mt-10 w-fit">
        {" "}
        Find your dream company
      </h2>
      <p className="text-2xl text-gray-600 text-left ml-50 mt-2 mb-4 leading-relaxed">
        Explore our curated list of top companies looking for talent like you.
      </p>
      <div className="grid grid-cols-3 gap-6 w-full pr-50 pl-50 mb-20">
        {infos.map((info, index) => {
          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md border border-violet-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 overflow-hidden group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src="1.jpg"
                  alt={`${info.name} background`}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src="user.png"
                    alt={`${info.name} logo`}
                    className="w-20 h-20 object-cover rounded-full border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
              <div className="p-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-violet-600 transition-colors duration-300">
                  {info.name}
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed text-sm line-clamp-3">
                  {info.description}
                </p>
                <div className="flex items-center text-gray-500">
                  <div className="text-sm font-medium">{info.location}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CardCompanies;
