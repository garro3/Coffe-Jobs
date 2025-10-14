const TutoJob = () => {
  return (
    <div>
      <h2 className="text-4xl font-bold text-right bg-gradient-to-l from-violet-100 to-purple-300 p-2 rounded-xl ml-auto mr-60 w-fit">
        {" "}
        Find your job
      </h2>
      <p className="text-2xl text-gray-600 text-right mr-60 mt-2 mb-4 leading-relaxed">
        Follow these steps to land your dream job with ease.
      </p>
      <div className="grid grid-cols-2 gap-15 w-full pr-60 pl-60 mb-50">
        <div
          className="mb-10 w-full h-full rounded-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('./woman-laptop-sitting.png')",
            backgroundSize: "contain",
          }}
        ></div>
        <div className="mb-10 text-left bg-gradient-to-b from-purple-300 to-purple-400 p-5 rounded-xl">
          <h1 className="text-white text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit">
            Comment faire ?
          </h1>
          <p className="text-zinc-100 text-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <p className="text-zinc-100 text-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <p className="text-zinc-100 text-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
        <div className="mb-10 text-left bg-gradient-to-b from-purple-400 to-blue-400 p-5 rounded-xl">
          <h1 className="text-white text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit">
            Traverse la rue
          </h1>
          <p className="text-zinc-100 text-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <p className="text-zinc-100 text-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <p className="text-zinc-100 text-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <p className="text-zinc-100 text-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
        <div
          className="mb-10 w-full h-full rounded-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('./people-connecting.png')",
            backgroundSize: "contain",
          }}
        ></div>
        <div
          className="mb-10 w-full h-full rounded-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('./wallet-money.png')",
            backgroundSize: "contain",
          }}
        ></div>
        <div className="mb-10 text-left bg-gradient-to-b from-blue-400 to-blue-200 p-5 rounded-xl">
          <h1 className="text-white text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit">
            Trouve un job
          </h1>
          <p className="text-zinc-100 text-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </div>
    </div>
  );
};
export default TutoJob;
