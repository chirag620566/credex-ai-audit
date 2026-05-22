export default function Pricing() {
  return (
    <section
      id="pricing"
      className="px-10 pb-28"
    >

      <h2 className="text-4xl font-bold text-center mb-14">
        Popular AI Plans
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="border border-gray-800 rounded-3xl p-10 bg-zinc-900 hover:border-cyan-400 transition">

          <h3 className="text-3xl font-bold mb-4">
            ChatGPT Plus
          </h3>

          <p className="text-cyan-400 text-5xl font-bold mb-6">
            $20
          </p>

          <ul className="space-y-4 text-gray-400">

            <li>✔ GPT-4 Access</li>
            <li>✔ Fast Responses</li>
            <li>✔ Ideal For Individuals</li>

          </ul>

        </div>

        <div className="border border-cyan-500 rounded-3xl p-10 bg-cyan-500/10 scale-105 shadow-2xl shadow-cyan-500/20">

          <h3 className="text-3xl font-bold mb-4">
            Claude Team
          </h3>

          <p className="text-cyan-400 text-5xl font-bold mb-6">
            $30
          </p>

          <ul className="space-y-4 text-gray-300">

            <li>✔ Team Collaboration</li>
            <li>✔ High Context Window</li>
            <li>✔ Best For Startups</li>

          </ul>

        </div>

        <div className="border border-gray-800 rounded-3xl p-10 bg-zinc-900 hover:border-green-400 transition">

          <h3 className="text-3xl font-bold mb-4">
            Cursor Pro
          </h3>

          <p className="text-green-400 text-5xl font-bold mb-6">
            $20
          </p>

          <ul className="space-y-4 text-gray-400">

            <li>✔ AI Coding Assistant</li>
            <li>✔ Developer Focused</li>
            <li>✔ Fast Autocomplete</li>

          </ul>

        </div>

      </div>

    </section>
  );
}