

export default function OurProcess() {
  return (
    <div>
<section className="py-20 bg-slate-950">
  <div className="max-w-7xl mx-auto  px-4">
    <div className="text-center mb-14">
      <span className="text-blue-400 font-medium uppercase tracking-wider">
        Our Process
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
        Simple & Transparent Workflow
      </h2>

      <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
        From idea to launch, we follow a structured process to ensure
        every project is delivered successfully.
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Step 1 */}
      <div className="relative bg-slate-900 border border-slate-800 p-8 rounded-3xl">
        <span className="absolute top-5 right-5 text-5xl font-bold text-slate-800">
          01
        </span>

        <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-2xl mb-5">
          🔍
        </div>

        <h3 className="text-xl font-semibold text-white mb-3">
          Discovery
        </h3>

        <p className="text-slate-400">
          Understand business goals, project requirements and target audience.
        </p>
      </div>

      {/* Step 2 */}
      <div className="relative bg-slate-900 border border-slate-800 p-8 rounded-3xl">
        <span className="absolute top-5 right-5 text-5xl font-bold text-slate-800">
          02
        </span>

        <div className="w-14 h-14 rounded-2xl bg-pink-500/10 flex items-center justify-center text-2xl mb-5">
          🎨
        </div>

        <h3 className="text-xl font-semibold text-white mb-3">
          Design
        </h3>

        <p className="text-slate-400">
          Create modern UI/UX designs focused on usability and conversions.
        </p>
      </div>

      {/* Step 3 */}
      <div className="relative bg-slate-900 border border-slate-800 p-8 rounded-3xl">
        <span className="absolute top-5 right-5 text-5xl font-bold text-slate-800">
          03
        </span>

        <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center text-2xl mb-5">
          💻
        </div>

        <h3 className="text-xl font-semibold text-white mb-3">
          Development
        </h3>

        <p className="text-slate-400">
          Build a fast, responsive and SEO-friendly website using modern technologies.
        </p>
      </div>

      {/* Step 4 */}
      <div className="relative bg-slate-900 border border-slate-800 p-8 rounded-3xl">
        <span className="absolute top-5 right-5 text-5xl font-bold text-slate-800">
          04
        </span>

        <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 flex items-center justify-center text-2xl mb-5">
          🚀
        </div>

        <h3 className="text-xl font-semibold text-white mb-3">
          Launch
        </h3>

        <p className="text-slate-400">
          Deploy the website, monitor performance and provide ongoing support.
        </p>
      </div>
    </div>
  </div>
</section>

    </div>
  )
}
