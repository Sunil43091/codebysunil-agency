export default function Brand() {
  return (
    <div>
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto  px-4">
          <div className="text-center mb-12">
            <span className="text-blue-500 uppercase tracking-widest text-sm">
              Trusted Experience
            </span>

            <h2 className="text-4xl font-bold text-white mt-3">
              Companies I've Worked With
            </h2>

            <p className="text-slate-400 mt-4">
              Experience gained from working with agencies and development
              teams.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="brand-card">
              <h3>ARC</h3>
              <span>Web Media</span>
            </div>

            <div className="brand-card">
              <h3>Binary</h3>
              <span>Data</span>
            </div>

            <div className="brand-card">
              <h3>Miracle</h3>
              <span>Web Soft</span>
            </div>

            <div className="brand-card active">
              <h3>Web</h3>
              <span>Perfection</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
