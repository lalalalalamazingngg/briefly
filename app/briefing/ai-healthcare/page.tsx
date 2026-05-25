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
            and streamline patient care.
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-gray-500 mb-10">

            <p>5 minute read</p>

            <p>Updated 1 hour ago</p>

            <p>BBC • Bloomberg • MIT Tech Review</p>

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
          <div className="bg-[#f4f8ff] border border-[#dfe8ff] rounded-[2rem] p-8 mb-12">

            <p className="uppercase tracking-widest text-xs font-semibold text-[#4f7cab] mb-4">
              Briefly Summary
            </p>

            <p className="text-lg leading-relaxed text-gray-700">
              AI systems are increasingly being integrated into hospitals
              and medical research facilities to assist doctors with
              diagnostics, patient analysis, and administrative tasks.
            </p>

          </div>

          {/* What Happened */}
          <div className="mb-14">

            <h2 className="text-3xl font-black mb-5">
              What Happened
            </h2>

            <p className="text-lg leading-9 text-gray-700 mb-6">
              Several healthcare providers announced expanded partnerships
              with AI companies this week as hospitals continue investing
              in tools designed to analyze scans, predict illnesses,
              and automate repetitive processes.
            </p>

            <p className="text-lg leading-9 text-gray-700">
              Researchers say AI-assisted systems may improve early
              disease detection and reduce diagnostic delays in areas
              facing physician shortages.
            </p>

          </div>

          {/* Key Context */}
          <div className="mb-14">

            <h2 className="text-3xl font-black mb-5">
              Key Context
            </h2>

            <div className="bg-white border border-[#ece7e2] rounded-[2rem] p-8">

              <p className="text-lg leading-9 text-gray-700 mb-6">
                Healthcare systems worldwide continue facing increasing
                patient demand, rising costs, and staffing shortages.
              </p>

              <p className="text-lg leading-9 text-gray-700">
                AI companies argue machine learning tools can reduce
                administrative burden while helping doctors identify
                diseases faster and more accurately.
              </p>

            </div>

          </div>

          {/* Key Statistics */}
          <div className="mb-14">

            <h2 className="text-3xl font-black mb-5">
              Key Statistics
            </h2>

            <div className="grid md:grid-cols-3 gap-4">

              <div className="bg-[#edf2ff] rounded-2xl p-6">

                <p className="text-sm text-gray-500 mb-2">
                  Hospitals Using AI
                </p>

                <p className="text-4xl font-black">
                  60%+
                </p>

              </div>

              <div className="bg-[#ffe8ef] rounded-2xl p-6">

                <p className="text-sm text-gray-500 mb-2">
                  Diagnostic Speed
                </p>

                <p className="text-4xl font-black">
                  30%
                </p>

              </div>

              <div className="bg-[#eefbf3] rounded-2xl p-6">

                <p className="text-sm text-gray-500 mb-2">
                  AI Market Growth
                </p>

                <p className="text-4xl font-black">
                  $180B
                </p>

              </div>

            </div>

          </div>

          {/* Concerns */}
          <div className="mb-14">

            <h2 className="text-3xl font-black mb-5">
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

          {/* Sources */}
          <div>

            <h2 className="text-3xl font-black mb-5">
              Sources & Reporting
            </h2>

            <div className="space-y-4">

              <a
                href="https://www.bbc.com/news"
                target="_blank"
                className="block bg-white border border-[#ece7e2] rounded-2xl p-5 hover:shadow-lg transition"
              >
                BBC Reporting →
              </a>

              <a
                href="https://www.bloomberg.com"
                target="_blank"
                className="block bg-white border border-[#ece7e2] rounded-2xl p-5 hover:shadow-lg transition"
              >
                Bloomberg Coverage →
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