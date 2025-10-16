const TutoJob = () => {
  return (
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-right bg-gradient-to-l from-violet-100 to-purple-300 p-2 rounded-xl ml-auto mr-0 md:mr-20 lg:mr-60 w-fit">
        Find your job
      </h2>
      <p className="text-lg md:text-2xl text-gray-600 text-right mr-0 md:mr-20 lg:mr-60 mt-2 mb-4 leading-relaxed">
        Follow these steps to land your dream job with ease.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full px-4 md:px-20 lg:px-60 mb-20">
        <div
          className="mb-10 w-full h-48 md:h-64 rounded-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('./woman-laptop-sitting.png')",
            backgroundSize: "contain",
          }}
        ></div>
        <div className="mb-10 text-left bg-gradient-to-b from-purple-300 to-purple-400 p-5 rounded-xl">
          <h1 className="text-white text-xl md:text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit">
            Discover Your Path
          </h1>
          <p className="text-zinc-100 text-sm md:text-md">
            Before applying anywhere, take time to understand what you really
            want. Identify your skills, interests, and the type of company
            culture that fits you best.
          </p>
          <p className="text-zinc-100 text-sm md:text-md">
            Build a clear and updated resume that reflects your strengths and
            ambitions. Every detail should tell a story of growth and
            motivation.
          </p>
          <p className="text-zinc-100 text-sm md:text-md">
            Knowing where you want to go is the first step to finding a job that
            feels right for you.
          </p>
        </div>
        <div className="mb-10 text-left bg-gradient-to-b from-purple-400 to-blue-400 p-5 rounded-xl">
          <h1 className="text-white text-xl md:text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit">
            Connect and Apply
          </h1>
          <p className="text-zinc-100 text-sm md:text-md">
            Don’t just send applications — build connections. Reach out to
            professionals, join online communities, and attend events related to
            your field.
          </p>
          <p className="text-zinc-100 text-sm md:text-md">
            Remember, job hunting is not only about being qualified, but also
            about being visible and genuine.
          </p>
        </div>
        <div
          className="mb-10 w-full h-48 md:h-64 rounded-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('./people-connecting.png')",
            backgroundSize: "contain",
          }}
        ></div>
        <div
          className="mb-10 w-full h-48 md:h-64 rounded-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('./wallet-money.png')",
            backgroundSize: "contain",
          }}
        ></div>
        <div className="mb-10 text-left bg-gradient-to-b from-blue-400 to-blue-200 p-5 rounded-xl">
          <h1 className="text-white text-xl md:text-2xl font-bold bg-white/25 p-2 mb-1 rounded-xl w-fit">
            Prepare and Succeed
          </h1>
          <p className="text-zinc-100 text-sm md:text-md">
            Research each company before your interview — know their products,
            challenges, and values. This shows commitment and curiosity.
          </p>
          <p className="text-zinc-100 text-sm md:text-md">
            During the interview, be authentic and confident. Employers
            appreciate honesty and enthusiasm more than rehearsed answers.
          </p>
          <p className="text-zinc-100 text-sm md:text-md">
            Once you receive an offer, take time to evaluate it. Choose a role
            that aligns with your goals, not just your needs.
          </p>
        </div>
      </div>
    </div>
  );
};
export default TutoJob;
