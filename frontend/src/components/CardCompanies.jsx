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
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-left bg-gradient-to-r from-violet-100 to-purple-300 p-2 rounded-xl mt-10 w-fit">
        Find your dream company
      </h2>
      <p className="text-lg md:text-2xl text-gray-600 text-left mt-2 mb-4 leading-relaxed">
        Explore our curated list of top companies looking for talent like you.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full mb-20">
        {infos.map((info, index) => {
          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md border border-violet-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 overflow-hidden group"
            >
              <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                <img
                  src="1.jpg"
                  alt={`${info.name} background`}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src="user.png"
                    alt={`${info.name} logo`}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-full border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2 sm:mb-3 group-hover:text-violet-600 transition-colors duration-300">
                  {info.name}
                </h2>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm sm:text-base line-clamp-3">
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
