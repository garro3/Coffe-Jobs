import Searchbar from '../components/Searchbar';
import { useEffect, useState } from 'react';
import axios from 'axios';
import CardCompanies from '../components/CardCompanies';
import TutoJob from '../components/TutoJob';

const Home = () => {
  return (
    <div>
      {/* <Searchbar /> */}
      <div className="flex flex-col items-center justify-center">
        <main className="flex flex-col items-center justify-center w-full flex-1 text-center -mt-20.5">
          <div
            className="w-full h-160 bg-cover bg-center flex flex-col items-center justify-center"
            style={{ backgroundImage: "url('/2.jpg')" }}
          >
            <h1 className="text-6xl font-bold bg-white/75 p-4 rounded-xl">
              Welcome to <span className="text-purple-600">CoffeeJob!</span>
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
