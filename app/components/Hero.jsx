export default function Hero() {
  return (
    <section
      id="home"
      className="flex flex-col items-center justify-center text-center px-6 py-32 relative"
    >

      <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-3xl rounded-full top-20"></div>

      <h1 className="text-6xl md:text-8xl font-extrabold leading-tight max-w-6xl relative z-10">

        Stop Overspending

        <span className="text-cyan-400">
          {" "}On AI Tools
        </span>

      </h1>

      <p className="text-gray-400 text-xl mt-8 max-w-3xl relative z-10">

        Discover hidden savings in your ChatGPT, Claude,
        Cursor, Copilot and AI subscriptions instantly.

      </p>

      <div className="flex gap-5 mt-10 relative z-10">

        <button className="bg-cyan-400 hover:bg-cyan-500 hover:scale-105 transition duration-300 px-8 py-4 rounded-xl text-black font-bold shadow-lg shadow-cyan-500/30">
          Start Free Audit
        </button>

        <button className="border border-gray-700 hover:border-cyan-400 hover:scale-105 transition duration-300 px-8 py-4 rounded-xl">
          View Demo
        </button>

      </div>

    </section>
  );
}