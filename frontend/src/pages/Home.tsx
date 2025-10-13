import Searchbar from "../components/Searchbar";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <div>
        <Searchbar />
      </div>
      <div className="flex flex-col items-center justify-center flex-1">
        <main className="flex flex-col items-center justify-center w-full flex-1 text-center">
          <h1 className="text-6xl font-bold">
            Welcome to{" "}
            <span className="text-purple-600">
              CofeeJob!
            </span>
          </h1>
          <p className="mt-3 text-2xl">
            Find a job while you drink your coffee.
          </p>
        </main>
      </div>
    </div>
  );
};

export default Home;
