export default function Service() {
  return (
    <div>
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto  px-4">
          <div className="text-center mb-16">
            <span className="text-blue-500 uppercase tracking-widest text-sm">
              Our Services
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3">
              Solutions That Help Your Business Grow
            </h2>

            <p className="text-slate-400 max-w-2xl mx-auto mt-4">
              From stunning websites to scalable web applications, we build
              digital experiences that convert visitors into customers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="service-card">
              <i className="fa-solid fa-laptop-code"></i>
              <h3>Website Design</h3>
              <p>Modern, responsive and conversion-focused website designs.</p>
            </div>

            {/* Card 2 */}
            <div className="service-card">
              <i className="fa-solid fa-code"></i>
              <h3>Frontend Development</h3>
              <p>
                Fast and interactive interfaces built using modern technologies.
              </p>
            </div>

            {/* Card 3 */}
            <div className="service-card">
              <i className="fa-brands fa-react"></i>
              <h3>React Development</h3>
              <p>Scalable React applications with clean architecture.</p>
            </div>

            {/* Card 4 */}
            <div className="service-card">
              <i className="fa-solid fa-bolt"></i>
              <h3>Next.js Development</h3>
              <p>SEO-friendly and high-performance Next.js websites.</p>
            </div>

            {/* Card 5 */}
            <div className="service-card">
              <i className="fa-brands fa-wordpress"></i>
              <h3>WordPress Development</h3>
              <p>Custom WordPress websites and business solutions.</p>
            </div>

            {/* Card 6 */}
            <div className="service-card">
              <i className="fa-brands fa-shopify"></i>
              <h3>Shopify Development</h3>
              <p>Professional online stores optimized for conversions.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
