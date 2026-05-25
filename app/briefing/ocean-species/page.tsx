export default function Page() {
  return (
    <main className="min-h-screen bg-[#faf7f5] text-[#1a1a1a]">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-[#ece7e2] px-8 py-5">

        <div className="max-w-5xl mx-auto flex justify-between items-center">

          <a href="/" className="text-3xl font-black tracking-tight">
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

          <div className="inline-block bg-[#dff7ff] text-[#3f84a0] text-xs font-semibold px-4 py-2 rounded-full mb-6">
            SCIENCE
          </div>

          <h1 className="text-6xl font-black leading-[1.05] tracking-tight max-w-4xl mb-6">
            Scientists Discover New Deep Ocean Species
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mb-8">
            Marine researchers documented several previously unknown species
            during a deep-sea expedition in the Pacific Ocean.
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-gray-500 mb-10">

            <p>7 minute read</p>

            <p>Updated today</p>

            <p>National Geographic • NOAA • AP</p>

          </div>

          <img
            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-[520px] object-cover rounded-[2.5rem]"
          />

        </div>

      </section>

      {/* Content */}
      <section className="px-8 pb-24">

        <div className="max-w-3xl mx-auto">

          {/* Summary */}
          <div className="bg-[#eef9ff] border border-[#d9eef8] rounded-[2rem] p-8 mb-12">

            <p className="uppercase tracking-widest text-xs font-semibold text-[#3f84a0] mb-4">
              Briefly Summary
            </p>

            <p className="text-lg leading-relaxed text-gray-700">
              Scientists discovered several previously undocumented marine
              organisms while exploring deep ocean ecosystems in the Pacific.
            </p>

          </div>

          {/* What Happened */}
          <div className="mb-14">

            <h2 className="text-3xl font-black mb-5">
              What Happened
            </h2>

            <p className="text-lg leading-9 text-gray-700 mb-6">
              Marine researchers conducting a deep-sea expedition documented
              multiple previously unidentified species living thousands
              of feet below sea level.
            </p>

            <p className="text-lg leading-9 text-gray-700">
              Scientists say the discoveries could improve understanding
              of biodiversity and extreme underwater ecosystems.
            </p>

          </div>

          {/* Why It Matters */}
          <div className="mb-14">

            <h2 className="text-3xl font-black mb-5">
              Why It Matters
            </h2>

            <p className="text-lg leading-9 text-gray-700">
              Researchers say humans have explored only a small percentage
              of the world’s oceans, meaning countless species and ecosystems
              may still remain undiscovered.
            </p>

          </div>

          {/* Key Findings */}
          <div className="mb-14">

            <h2 className="text-3xl font-black mb-5">
              Key Findings
            </h2>

            <div className="space-y-5">

              <div className="bg-white border border-[#ece7e2] rounded-2xl p-6">

                <p className="font-semibold mb-2">
                  Previously Unknown Species
                </p>

                <p className="text-gray-700">
                  Researchers identified multiple organisms never before documented.
                </p>

              </div>

              <div className="bg-white border border-[#ece7e2] rounded-2xl p-6">

                <p className="font-semibold mb-2">
                  Deep-Sea Ecosystems
                </p>

                <p className="text-gray-700">
                  Scientists continue studying how organisms survive under extreme pressure.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}