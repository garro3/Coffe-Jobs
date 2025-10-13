import Searchbar from "../components/Searchbar";
import { useEffect, useState } from "react";
import axios from "axios";
import CardCompanies from "../components/CardCompanies";
import TutoJob from "../components/TutoJob";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <div>
        <Searchbar />
      </div>
      <div className="flex flex-col items-center justify-center flex-1 h-50">
        <main className="flex flex-col items-center justify-center w-full flex-1 text-center">
          <div
            className="w-full h-130 bg-cover bg-center flex flex-col items-center justify-center"
            style={{ backgroundImage: "url('/2.jpg')" }}
          >
            <h1 className="text-6xl font-bold bg-white/75 p-4 rounded-xl">
              Welcome to <span className="text-purple-600">CofeeJob!</span>
            </h1>
            <p className="text-2xl mt-5 bg-white/75 p-4 rounded-xl">
              Find a job while you drink your coffee.
            </p>
          </div>
          <CardCompanies />
          <TutoJob />
        </main>
      </div>
    </div>
  );
};

export default Home;
