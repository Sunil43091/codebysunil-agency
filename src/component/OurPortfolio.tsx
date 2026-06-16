export default function OurPortfolio() {
  return (
    <div>
      <section className="py-20 bg-[#0f172a]">
        <div className="container mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-12">
            <span className="text-blue-400 font-medium uppercase tracking-wider">
              Our Portfolio
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
              Recent Projects
            </h2>

            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              Explore some of our recent work across business websites,
              ecommerce stores, landing pages and modern web applications.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button className="px-6 py-3 rounded-full bg-blue-600 text-white font-medium">
              All
            </button>

            <button className="px-6 py-3 rounded-full border border-slate-700 text-slate-300 hover:border-blue-500 hover:text-white transition">
              Business
            </button>

            <button className="px-6 py-3 rounded-full border border-slate-700 text-slate-300 hover:border-blue-500 hover:text-white transition">
              Ecommerce
            </button>

            <button className="px-6 py-3 rounded-full border border-slate-700 text-slate-300 hover:border-blue-500 hover:text-white transition">
              Landing Page
            </button>

            <button className="px-6 py-3 rounded-full border border-slate-700 text-slate-300 hover:border-blue-500 hover:text-white transition">
              React
            </button>

            <button className="px-6 py-3 rounded-full border border-slate-700 text-slate-300 hover:border-blue-500 hover:text-white transition">
              Next.js
            </button>
          </div>

          {/* Portfolio Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1 */}
            <div className="group bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-blue-500 transition">
              <div className="overflow-hidden">
                <img
                  src="/Business.avif"
                  alt="Business Website"
                  className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-6">
                <span className="text-blue-400 text-sm">Business</span>

                <h3 className="text-xl font-semibold text-white mt-2">
                  Corporate Business Website
                </h3>

                <p className="text-slate-400 mt-3">
                  Modern company website designed for lead generation and
                  branding.
                </p>

                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-white mt-5"
                >
                  View Project →
                </a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-blue-500 transition">
              <div className="overflow-hidden">
                <img
                  src="/Ecommerce.avif"
                  alt="Ecommerce Website"
                  className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-6">
                <span className="text-green-400 text-sm">Ecommerce</span>

                <h3 className="text-xl font-semibold text-white mt-2">
                  Online Store
                </h3>

                <p className="text-slate-400 mt-3">
                  Fully responsive ecommerce website with product catalog and
                  checkout.
                </p>

                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-white mt-5"
                >
                  View Project →
                </a>
              </div>
            </div>

            {/* Project 3 */}
            <div className="group bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-blue-500 transition">
              <div className="overflow-hidden">
                <img
                  src="/Next.js.avif"
                  alt="Next.js Website"
                  className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-6">
                <span className="text-purple-400 text-sm">Next.js</span>

                <h3 className="text-xl font-semibold text-white mt-2">
                  SaaS Landing Page
                </h3>

                <p className="text-slate-400 mt-3">
                  High-converting landing page built with Next.js and Tailwind
                  CSS.
                </p>

                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-white mt-5"
                >
                  View Project →
                </a>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition">
              View All Projects
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
