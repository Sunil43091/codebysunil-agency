
export default function FAQ() {
  return (
    <div>
<section className="py-20 bg-slate-950">
  <div className="container mx-auto px-6 max-w-4xl">
    <div className="text-center mb-14">
      <span className="text-blue-400 uppercase tracking-wider">
        FAQ
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
        Frequently Asked Questions
      </h2>
    </div>

    <div className="space-y-4">
      {[
        {
          q: "How long does a website take?",
          a: "Most websites are completed within 1-3 weeks depending on requirements.",
        },
        {
          q: "What technologies do you use?",
          a: "HTML, CSS, JavaScript, React, Next.js, WordPress, Shopify and Tailwind CSS.",
        },
        {
          q: "Do you provide SEO?",
          a: "Yes, every website is built with SEO best practices and performance optimization.",
        },
        {
          q: "Do you provide support after launch?",
          a: "Yes, ongoing support and maintenance services are available.",
        },
        {
          q: "What is the project cost?",
          a: "Pricing depends on project scope, features and timeline.",
        },
      ].map((faq, i) => (
        <details
          key={i}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-5"
        >
          <summary className="cursor-pointer text-white font-medium">
            {faq.q}
          </summary>

          <p className="text-slate-400 mt-4">
            {faq.a}
          </p>
        </details>
      ))}
    </div>
  </div>
</section>

    </div>
  )
}
