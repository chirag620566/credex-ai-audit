export default function FAQ() {
  return (
    <section className="px-10 pb-32">

      <h2 className="text-4xl font-bold text-center mb-14">
        Frequently Asked Questions
      </h2>

      <div className="max-w-4xl mx-auto space-y-6">

        <div className="bg-zinc-900 border border-gray-800 rounded-2xl p-6 hover:border-cyan-400 transition">

          <h3 className="text-2xl font-semibold mb-3 text-cyan-400">
            How does the AI audit work?
          </h3>

          <p className="text-gray-400 leading-7">
            Credex analyzes your AI subscriptions and identifies unnecessary spending opportunities.
          </p>

        </div>

        <div className="bg-zinc-900 border border-gray-800 rounded-2xl p-6 hover:border-pink-400 transition">

          <h3 className="text-2xl font-semibold mb-3 text-pink-400">
            Is the audit free?
          </h3>

          <p className="text-gray-400 leading-7">
            Yes, you can run a free audit to discover hidden AI subscription costs instantly.
          </p>

        </div>

        <div className="bg-zinc-900 border border-gray-800 rounded-2xl p-6 hover:border-green-400 transition">

          <h3 className="text-2xl font-semibold mb-3 text-green-400">
            Which AI tools are supported?
          </h3>

          <p className="text-gray-400 leading-7">
            We support ChatGPT, Claude, Cursor, GitHub Copilot and many other AI platforms.
          </p>

        </div>

      </div>

    </section>
  );
}