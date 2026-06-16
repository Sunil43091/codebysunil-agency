export default function Testimonials() {
  return (
    <div>
      <section className="py-20 bg-[#0f172a]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-blue-400 uppercase tracking-wider">
              Testimonials
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
              What Clients Say
            </h2>

            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              Trusted by businesses and startups for quality web design and
              development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Rajesh Sharma",
                role: "Business Owner",
                text: "Sunil delivered our website before deadline. The design looks modern and professional.",
              },
              {
                name: "Aman Verma",
                role: "Startup Founder",
                text: "Excellent communication and great React development skills. Highly recommended.",
              },
              {
                name: "Gurpreet Singh",
                role: "Ecommerce Owner",
                text: "Our website speed and SEO improved significantly after redesign.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-8"
              >
                <div className="text-yellow-400 text-xl mb-4">⭐⭐⭐⭐⭐</div>

                <p className="text-slate-300 mb-6">"{item.text}"</p>

                <div>
                  <h4 className="text-white font-semibold">{item.name}</h4>

                  <span className="text-slate-500 text-sm">{item.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
