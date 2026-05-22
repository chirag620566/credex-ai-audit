export default function Features() {
  return (
    <section
      id="features"
      className="grid md:grid-cols-3 gap-8 px-10 pb-24"
    >

      <div className="bg-zinc-900/80 backdrop-blur-lg p-8 rounded-3xl border border-gray-800 hover:border-cyan-400 hover:-translate-y-2 transition duration-300">

        <h2 className="text-2xl font-bold mb-4 text-cyan-400">
          Instant Audit
        </h2>

        <p className="text-gray-400 leading-7">
          Analyze AI tool spending in seconds with intelligent recommendations and optimized plans.
        </p>

      </div>

      <div className="bg-zinc-900/80 backdrop-blur-lg p-8 rounded-3xl border border-gray-800 hover:border-pink-400 hover:-translate-y-2 transition duration-300">

        <h2 className="text-2xl font-bold mb-4 text-pink-400">
          Save Money
        </h2>

        <p className="text-gray-400 leading-7">
          Find cheaper plans and reduce unnecessary AI subscription costs across your company.
        </p>

      </div>

      <div className="bg-zinc-900/80 backdrop-blur-lg p-8 rounded-3xl border border-gray-800 hover:border-green-400 hover:-translate-y-2 transition duration-300">

        <h2 className="text-2xl font-bold mb-4 text-green-400">
          Smart Insights
        </h2>

        <p className="text-gray-400 leading-7">
          AI-generated recommendations personalized for your startup team and workflow.
        </p>

      </div>

    </section>
  );
}