import Searchbar from "../components/Searchbar";
import { useEffect, useState } from "react";
import axios from "axios";
import CardCompanies from "../components/CardCompanies";

const Home = () => {
  
  return (
    <div className="min-h-screen flex flex-col">
      <div>
        <Searchbar />
      </div>
      <div className="flex flex-col items-center justify-center flex-1 h-50">
        <main className="flex flex-col items-center justify-center w-full flex-1 text-center">
          <div className="mt-40 mb-28">
            <h1 className="text-6xl font-bold ">
              Welcome to <span className="text-purple-600">CofeeJob!</span>
            </h1>
            <p className="text-2xl mt-5 ">
              Find a job while you drink your coffee.
            </p>
          </div>
          <div className=" m-10">
            <h2 className="text-4xl font-bold text-left bg-gradient-to-r from-violet-100 to-purple-300 p-2 rounded-xl ml-50 mt-10 w-fit">
              {" "}
              Find your dream company
            </h2>
            <p className="text-2xl text-gray-600 text-left ml-50 mt-2 mb-4 leading-relaxed">
              Explore our curated list of top companies looking for talent like you.
            </p>
            <CardCompanies />
          </div>
          
        </main>
      </div>
    </div>
  );
};

export default Home;
