export default function Hero() {
  return (
    <div>
      <section className="relative bg-teal-500 text-white overflow-hidden">
        {/* Container */}
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center">
          {/* LEFT CONTENT */}
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              <span className="text-black">We Build Modern Websites</span>{" "}
              That Grow <br />
              Your Business
            </h1>

            <p className="text-lg text-white/80 max-w-md">
              Website Design, React, Next.js, Shopify & SEO Solutions.
            </p>

            <div className="flex items-center gap-4">
              <button className="bg-white text-teal-600 px-6 py-3 rounded-full font-semibold">
                Get Free Quote
              </button>
              <button className="bg-white text-teal-600 px-6 py-3 rounded-full font-semibold">
                View Portfolio
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex-1 relative mt-10 lg:mt-0">
            <img
              src="/hero.avif"
              alt="Web Development Agency"
              className="w-full max-w-md mx-auto rounded-3xl shadow-lg object-cover"
            />

            {/* Projects */}
            <div className="absolute top-10 left-0 bg-white text-black px-5 py-4 rounded-xl shadow-lg">
              <p className="text-2xl font-bold">100+</p>
              <p className="text-sm text-gray-500">Projects Delivered</p>
            </div>

            {/* Experience */}
            <div className="absolute bottom-10 left-5 bg-white text-black px-5 py-4 rounded-xl shadow-lg">
              <p className="text-2xl font-bold">4+</p>
              <p className="text-sm text-gray-500">Years Experience</p>
            </div>

            {/* Client Satisfaction */}
            <div className="absolute top-32 right-0 bg-white text-black px-5 py-4 rounded-xl shadow-lg">
              <p className="text-2xl font-bold">98%</p>
              <p className="text-sm text-gray-500">Client Satisfaction</p>
            </div>
          </div>
        </div>

        {/* Bottom Curve */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-white rounded-t-[100%]" />
      </section>
    </div>
  );
}
