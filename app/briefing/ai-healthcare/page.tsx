export default function Page() {
  return (
    <main className="min-h-screen bg-[#faf7f5] text-[#1a1a1a]">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-[#ece7e2] px-8 py-5">

        <div className="max-w-5xl mx-auto flex justify-between items-center">

          <a
            href="/"
            className="text-3xl font-black tracking-tight"
          >
            BRIEFLY
          </a>

          <p className="text-sm text-gray-500">
            AI-generated debrief
          </p>

        </div>

      </nav>

      {/* Hero */}
      <section className="px-8 pt-14 pb-10">

        <div className="max-w-5xl mx-auto">

          <div className="inline-block bg-[#e8f4ff] text-[#4f7cab] text-xs font-semibold px-4 py-2 rounded-full mb-6">
            TECHNOLOGY
          </div>

          <h1 className="text-6xl font-black leading-[1.05] tracking-tight max-w-4xl mb-6">
            AI Tools Continue Expanding Across Healthcare
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mb-8">
            Hospitals and researchers are increasingly adopting AI systems
            to improve disease detection, reduce diagnostic delays,
            and streamline patient care worldwide.
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-gray-500 mb-10">

            <p>9 minute read</p>

            <p>Updated 1 hour ago</p>

            <p>BBC • Bloomberg • MIT Technology Review</p>

          </div>

          <img
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-[520px] object-cover rounded-[2.5rem]"
          />

        </div>

      </section>

      {/* Content */}
      <section className="px-8 pb-24">

        <div className="max-w-3xl mx-auto">

          {/* Summary */}
          <div className="bg-[#f4f8ff] border border-[#dfe8ff] rounded-[2rem] p-8 mb-16">

            <p className="uppercase tracking-widest text-xs font-semibold text-[#4f7cab] mb-4">
              Briefly Summary
            </p>

            <p className="text-lg leading-relaxed text-gray-700">
              AI systems are rapidly becoming integrated into healthcare
              systems to assist doctors with diagnostics, patient analysis,
              administrative tasks, and medical research.
            </p>

          </div>

          {/* What Happened */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              What Happened
            </h2>

            <p className="text-lg leading-9 text-gray-700 mb-6">
              Several major healthcare providers announced expanded
              investments in artificial intelligence tools this week
              as hospitals continue searching for ways to improve
              efficiency and patient outcomes.
            </p>

            <p className="text-lg leading-9 text-gray-700 mb-6">
              AI-assisted systems are increasingly being used to analyze
              scans, identify disease patterns, summarize medical records,
              and automate repetitive administrative tasks.
            </p>

            <p className="text-lg leading-9 text-gray-700">
              Researchers say these tools could help reduce physician
              burnout and improve early detection of illnesses in areas
              facing doctor shortages.
            </p>

          </div>

          {/* Pull Quote */}
          <div className="border-l-4 border-[#dfe8ff] pl-6 py-2 mb-16">

            <p className="text-3xl font-bold leading-relaxed text-[#4f7cab]">
              “Healthcare systems worldwide are increasingly treating AI
              as a core infrastructure tool rather than an experiment.”
            </p>

          </div>

          {/* Why It Matters */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              Why It Matters
            </h2>

            <p className="text-lg leading-9 text-gray-700 mb-6">
              Healthcare systems globally continue facing rising costs,
              staffing shortages, and increasing patient demand.
            </p>

            <p className="text-lg leading-9 text-gray-700">
              Supporters argue AI could help hospitals process information
              faster, improve diagnostic accuracy, and expand access
              to medical care in underserved regions.
            </p>

          </div>

          {/* Secondary Image */}
          <img
            src="https://images.unsplash.com/photo-1581595219315-a187dd40c322?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-[420px] object-cover rounded-[2rem] mb-16"
          />

          {/* Key Context */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              Key Context
            </h2>

            <div className="bg-white border border-[#ece7e2] rounded-[2rem] p-8">

              <p className="text-lg leading-9 text-gray-700 mb-6">
                AI development in healthcare accelerated significantly
                following advances in machine learning and generative AI.
              </p>

              <p className="text-lg leading-9 text-gray-700 mb-6">
                Hospitals increasingly use algorithms to identify
                abnormalities in scans and prioritize high-risk patients.
              </p>

              <p className="text-lg leading-9 text-gray-700">
                Governments and regulators are now debating how these
                technologies should be monitored to ensure safety,
                transparency, and fairness.
              </p>

            </div>

          </div>

          {/* Key Statistics */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              Key Statistics
            </h2>

            <div className="grid md:grid-cols-3 gap-4">

              <div className="bg-[#edf2ff] rounded-2xl p-6">

                <p className="text-sm text-gray-500 mb-2">
                  Hospitals Testing AI
                </p>

                <p className="text-4xl font-black">
                  60%+
                </p>

              </div>

              <div className="bg-[#ffe8ef] rounded-2xl p-6">

                <p className="text-sm text-gray-500 mb-2">
                  Diagnostic Speed Gains
                </p>

                <p className="text-4xl font-black">
                  30%
                </p>

              </div>

              <div className="bg-[#eefbf3] rounded-2xl p-6">

                <p className="text-sm text-gray-500 mb-2">
                  Global AI Market
                </p>

                <p className="text-4xl font-black">
                  $180B
                </p>

              </div>

            </div>

          </div>

          {/* Perspectives */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              What Different Sources Are Emphasizing
            </h2>

            <div className="space-y-6">

              <div className="bg-white border border-[#ece7e2] rounded-2xl p-6">

                <p className="font-semibold text-lg mb-3">
                  MIT Technology Review
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Focused heavily on regulation and long-term ethical
                  concerns surrounding AI-assisted medical systems.
                </p>

              </div>

              <div className="bg-white border border-[#ece7e2] rounded-2xl p-6">

                <p className="font-semibold text-lg mb-3">
                  Bloomberg
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Emphasized competition between healthcare companies
                  and major tech firms investing in AI infrastructure.
                </p>

              </div>

              <div className="bg-white border border-[#ece7e2] rounded-2xl p-6">

                <p className="font-semibold text-lg mb-3">
                  BBC
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Focused on patient experiences and concerns regarding
                  trust, privacy, and accessibility.
                </p>

              </div>

            </div>

          </div>

          {/* Timeline */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              Timeline
            </h2>

            <div className="space-y-8">

              <div className="border-l-2 border-[#dfe7ff] pl-5">

                <p className="font-bold mb-2">
                  2022
                </p>

                <p className="text-gray-700">
                  Hospitals begin large-scale AI-assisted diagnostics testing.
                </p>

              </div>

              <div className="border-l-2 border-[#ffdce6] pl-5">

                <p className="font-bold mb-2">
                  2024
                </p>

                <p className="text-gray-700">
                  Healthcare providers expand partnerships with AI companies.
                </p>

              </div>

              <div className="border-l-2 border-[#dff5e8] pl-5">

                <p className="font-bold mb-2">
                  Today
                </p>

                <p className="text-gray-700">
                  AI systems increasingly assist patient workflows and diagnostics.
                </p>

              </div>

            </div>

          </div>

          {/* Key Terms */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              Key Terms Explained
            </h2>

            <div className="space-y-5">

              <div className="bg-white border border-[#ece7e2] rounded-2xl p-6">

                <p className="font-semibold mb-2">
                  Machine Learning
                </p>

                <p className="text-gray-700">
                  AI systems trained to recognize patterns and improve predictions using data.
                </p>

              </div>

              <div className="bg-white border border-[#ece7e2] rounded-2xl p-6">

                <p className="font-semibold mb-2">
                  Diagnostic Imaging
                </p>

                <p className="text-gray-700">
                  Medical scans such as MRIs, X-rays, and CT scans used to identify disease.
                </p>

              </div>

            </div>

          </div>

          {/* Concerns */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              Key Concerns
            </h2>

            <div className="space-y-6">

              <div className="bg-white border border-[#ece7e2] rounded-2xl p-6">

                <p className="font-semibold mb-3">
                  Data Privacy
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Experts warn patient privacy and medical data security
                  remain major concerns as AI adoption expands.
                </p>

              </div>

              <div className="bg-white border border-[#ece7e2] rounded-2xl p-6">

                <p className="font-semibold mb-3">
                  Diagnostic Bias
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Researchers continue studying whether AI systems may
                  produce biased or inaccurate outcomes.
                </p>

              </div>

            </div>

          </div>

          {/* What Happens Next */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              What Happens Next
            </h2>

            <p className="text-lg leading-9 text-gray-700 mb-6">
              Hospitals are expected to continue expanding AI integration
              while regulators debate standards for transparency and oversight.
            </p>

            <p className="text-lg leading-9 text-gray-700">
              Analysts believe healthcare AI could become one of the
              largest technology sectors globally over the next decade.
            </p>

          </div>

          {/* Sources */}
          <div>

            <h2 className="text-4xl font-black mb-6">
              Sources & Reporting
            </h2>

            <div className="space-y-4">

              <a
                href="https://www.bbc.com/news"
                target="_blank"
                className="block bg-white border border-[#ece7e2] rounded-2xl p-5 hover:shadow-lg transition"
              >
                BBC Coverage →
              </a>

              <a
                href="https://www.bloomberg.com"
                target="_blank"
                className="block bg-white border border-[#ece7e2] rounded-2xl p-5 hover:shadow-lg transition"
              >
                Bloomberg Reporting →
              </a>

              <a
                href="https://www.technologyreview.com"
                target="_blank"
                className="block bg-white border border-[#ece7e2] rounded-2xl p-5 hover:shadow-lg transition"
              >
                MIT Technology Review →
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
