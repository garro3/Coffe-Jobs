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

  console.log(" COMPANY INFOS : ", infos)

  const partnerCompanies = infos.filter((company) => company.partner)

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-left bg-gradient-to-r from-violet-100 to-purple-300 p-2 rounded-xl mt-10 w-fit">
        Find your dream company
      </h2>
      <p className="text-lg md:text-2xl text-gray-600 text-left mt-2 mb-4 leading-relaxed">
        Explore our curated list of top companies looking for talent like you.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full mb-20">
        {partnerCompanies.map((info, index) => {
          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md border border-violet-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 overflow-hidden group"
            >
              <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold w-26 m-2">
                  <div className="flex items-center justify-center gap-1">
                    <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      <div className="flex items-center justify-center gap-1">
                        <svg class="w-4 h-4 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                          <path fill-rule="evenodd" d="M12 2c-.791 0-1.55.314-2.11.874l-.893.893a.985.985 0 0 1-.696.288H7.04A2.984 2.984 0 0 0 4.055 7.04v1.262a.986.986 0 0 1-.288.696l-.893.893a2.984 2.984 0 0 0 0 4.22l.893.893a.985.985 0 0 1 .288.696v1.262a2.984 2.984 0 0 0 2.984 2.984h1.262c.261 0 .512.104.696.288l.893.893a2.984 2.984 0 0 0 4.22 0l.893-.893a.985.985 0 0 1 .696-.288h1.262a2.984 2.984 0 0 0 2.984-2.984V15.7c0-.261.104-.512.288-.696l.893-.893a2.984 2.984 0 0 0 0-4.22l-.893-.893a.985.985 0 0 1-.288-.696V7.04a2.984 2.984 0 0 0-2.984-2.984h-1.262a.985.985 0 0 1-.696-.288l-.893-.893A2.984 2.984 0 0 0 12 2Zm3.683 7.73a1 1 0 1 0-1.414-1.413l-4.253 4.253-1.277-1.277a1 1 0 0 0-1.415 1.414l1.985 1.984a1 1 0 0 0 1.414 0l4.96-4.96Z" clip-rule="evenodd" />
                        </svg>

                        <p className="text-center">Partner</p>
                      </div>
                    </div>
                  </div>
                </div>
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
