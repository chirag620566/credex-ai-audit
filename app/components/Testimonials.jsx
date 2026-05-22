export default function Testimonials() {
  return (
    <section className="px-10 pb-28">

      <h2 className="text-4xl font-bold text-center mb-14">
        What Teams Say
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-zinc-900 border border-gray-800 p-8 rounded-3xl hover:border-cyan-400 transition">

          <p className="text-gray-300 leading-7">
            “Credex helped us reduce unnecessary AI expenses within one week.”
          </p>

          <h3 className="mt-6 text-cyan-400 font-bold">
            — Startup Founder
          </h3>

        </div>

        <div className="bg-zinc-900 border border-gray-800 p-8 rounded-3xl hover:border-pink-400 transition">

          <p className="text-gray-300 leading-7">
            “The smartest AI cost optimization platform we’ve used.”
          </p>

          <h3 className="mt-6 text-pink-400 font-bold">
            — Product Manager
          </h3>

        </div>

        <div className="bg-zinc-900 border border-gray-800 p-8 rounded-3xl hover:border-green-400 transition">

          <p className="text-gray-300 leading-7">
            “We saved thousands on AI subscriptions using their audit tool.”
          </p>

          <h3 className="mt-6 text-green-400 font-bold">
            — SaaS Agency
          </h3>

        </div>

      </div>

    </section>
  );
}