export default function Footer() {
  return (
    <div className="bg-[#2b2e4a] text-white py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">

        {/* Logo + Title */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="">
            <span className="font-bold text-lg">codebysunil-agency</span>
          </div>
        </div>

        {/* Newsletter */}
        <h2 className="text-gray-300 mb-4">
          Subscribe to get our Newsletter
        </h2>

        <div className="flex justify-center items-center gap-3 mb-8">
          <input
            type="email"
            placeholder="Your Email"
            className="bg-transparent border border-gray-500 rounded-full px-5 py-2 text-sm w-64 outline-none focus:border-cyan-400"
          />
          <button className="bg-gradient-to-r from-cyan-400 to-teal-400 text-white px-6 py-2 rounded-full text-sm cursor-pointer">
            Subscribe
          </button>
        </div>

        {/* Links */}
        <div className="flex justify-center gap-4 text-sm text-gray-400 mb-4">
          <a href="#" className="hover:text-white">Careers</a>
          <span>|</span>
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <span>|</span>
          <a href="#" className="hover:text-white">Terms & Conditions</a>
        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-xs">
          © 2021 Class Technologies Inc.
        </p>
      </div>
    </div>
  );
}