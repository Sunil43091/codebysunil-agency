export default function WhyChooseUs() {
  return (
    <div>
        <section className="py-20 bg-[#0f172a]">
  <div className="max-w-7xl mx-auto  px-4">
    <div className="text-center mb-14">
      <span className="text-blue-400 font-medium uppercase tracking-wider">
        Why Choose Us
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
        Built For Growth & Performance
      </h2>

      <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
        We create modern websites that help businesses build trust,
        attract customers and grow online.
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Card 1 */}
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl hover:-translate-y-2 transition duration-300">
        <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-5">
          🚀
        </div>

        <h3 className="text-xl font-semibold text-white mb-3">
          Fast Delivery
        </h3>

        <p className="text-slate-400">
          Projects delivered on time without compromising quality or
          performance.
        </p>
      </div>

      {/* Card 2 */}
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl hover:-translate-y-2 transition duration-300">
        <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center mb-5">
          📱
        </div>

        <h3 className="text-xl font-semibold text-white mb-3">
          Mobile Responsive
        </h3>

        <p className="text-slate-400">
          Websites look and work perfectly on mobile, tablet and desktop.
        </p>
      </div>

      {/* Card 3 */}
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl hover:-translate-y-2 transition duration-300">
        <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 flex items-center justify-center mb-5">
          📈
        </div>

        <h3 className="text-xl font-semibold text-white mb-3">
          SEO Friendly
        </h3>

        <p className="text-slate-400">
          Optimized structure and performance to help rank higher on Google.
        </p>
      </div>

      {/* Card 4 */}
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl hover:-translate-y-2 transition duration-300">
        <div className="w-14 h-14 rounded-2xl bg-pink-500/10 flex items-center justify-center mb-5">
          🎨
        </div>

        <h3 className="text-xl font-semibold text-white mb-3">
          Modern Design
        </h3>

        <p className="text-slate-400">
          Clean, professional and conversion-focused user interface design.
        </p>
      </div>
    </div>
  </div>
</section>
    </div>
  )
}
