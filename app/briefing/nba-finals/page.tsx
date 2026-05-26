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

          <div className="inline-block bg-[#ffeede] text-[#c47d3f] text-xs font-semibold px-4 py-2 rounded-full mb-6">
            SPORTS
          </div>

          <h1 className="text-6xl font-black leading-[1.05] tracking-tight max-w-4xl mb-6">
            NBA Finals Draw Record Global Viewership
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mb-8">
            The NBA Finals generated major international engagement across
            television, streaming, and social media platforms this season.
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-gray-500 mb-10">

            <p>8 minute read</p>

            <p>Updated today</p>

            <p>ESPN • The Athletic • AP</p>

          </div>

          <img
            src="https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-[520px] object-cover rounded-[2.5rem]"
          />

        </div>

      </section>

      {/* Content */}
      <section className="px-8 pb-24">

        <div className="max-w-3xl mx-auto">

          {/* Summary */}
          <div className="bg-[#fff6ef] border border-[#ffe5cf] rounded-[2rem] p-8 mb-16">

            <p className="uppercase tracking-widest text-xs font-semibold text-[#c47d3f] mb-4">
              Briefly Summary
            </p>

            <p className="text-lg leading-relaxed text-gray-700">
              The NBA Finals became one of the league’s most digitally engaged
              championships, with millions of viewers watching through streaming,
              social media clips, and international broadcasts.
            </p>

          </div>

          {/* What Happened */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              What Happened
            </h2>

            <p className="text-lg leading-9 text-gray-700 mb-6">
              This year’s NBA Finals generated some of the league’s strongest
              global engagement numbers in recent years across television,
              streaming, and online platforms.
            </p>

            <p className="text-lg leading-9 text-gray-700 mb-6">
              Analysts say younger audiences increasingly consumed games through
              short-form highlights, live clips, and mobile streaming instead
              of traditional television broadcasts.
            </p>

            <p className="text-lg leading-9 text-gray-700">
              Social media activity surrounding players, reactions,
              and game highlights also contributed heavily to audience growth.
            </p>

          </div>

          {/* Pull Quote */}
          <div className="border-l-4 border-[#ffe5cf] pl-6 py-2 mb-16">

            <p className="text-3xl font-bold leading-relaxed text-[#c47d3f]">
              “Sports leagues increasingly depend on digital engagement
              and younger online audiences.”
            </p>

          </div>

          {/* Why It Matters */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              Why It Matters
            </h2>

            <p className="text-lg leading-9 text-gray-700 mb-6">
              Media companies and sports leagues continue adapting to changing
              viewing habits as audiences shift toward streaming platforms
              and mobile-first entertainment.
            </p>

            <p className="text-lg leading-9 text-gray-700">
              The Finals also demonstrated how sports events increasingly
              function as major social media moments beyond traditional broadcasts.
            </p>

          </div>

          {/* Secondary Image */}
          <img
            src="https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-[420px] object-cover rounded-[2rem] mb-16"
          />

          {/* Key Statistics */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              Key Numbers
            </h2>

            <div className="grid md:grid-cols-3 gap-4">

              <div className="bg-[#edf2ff] rounded-2xl p-6">

                <p className="text-sm text-gray-500 mb-2">
                  Peak Viewers
                </p>

                <p className="text-4xl font-black">
                  18M
                </p>

              </div>

              <div className="bg-[#ffe8ef] rounded-2xl p-6">

                <p className="text-sm text-gray-500 mb-2">
                  Streaming Growth
                </p>

                <p className="text-4xl font-black">
                  +22%
                </p>

              </div>

              <div className="bg-[#eefbf3] rounded-2xl p-6">

                <p className="text-sm text-gray-500 mb-2">
                  Social Views
                </p>

                <p className="text-4xl font-black">
                  2B+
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
                  ESPN
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Focused heavily on player performances, coaching strategies,
                  and game-by-game analysis.
                </p>

              </div>

              <div className="bg-white border border-[#ece7e2] rounded-2xl p-6">

                <p className="font-semibold text-lg mb-3">
                  The Athletic
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Emphasized the league’s digital growth and changing media consumption habits.
                </p>

              </div>

            </div>

          </div>

          {/* Public Reaction */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              Public Reaction
            </h2>

            <p className="text-lg leading-9 text-gray-700 mb-6">
              Fans praised the Finals for dramatic finishes,
              competitive matchups, and easier streaming accessibility.
            </p>

            <p className="text-lg leading-9 text-gray-700">
              Social media platforms experienced major engagement spikes
              during key moments throughout the series.
            </p>

          </div>

          {/* Timeline */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              Timeline
            </h2>

            <div className="space-y-8">

              <div className="border-l-2 border-[#dfe7ff] pl-5">

                <p className="font-bold mb-2">
                  Game 1
                </p>

                <p className="text-gray-700">
                  Finals begin with strong opening-night viewership.
                </p>

              </div>

              <div className="border-l-2 border-[#ffdce6] pl-5">

                <p className="font-bold mb-2">
                  Mid-Series
                </p>

                <p className="text-gray-700">
                  Streaming engagement and social media clips surge globally.
                </p>

              </div>

              <div className="border-l-2 border-[#dff5e8] pl-5">

                <p className="font-bold mb-2">
                  Finals Conclusion
                </p>

                <p className="text-gray-700">
                  Championship draws record international digital engagement.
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
                  Streaming Platforms
                </p>

                <p className="text-gray-700">
                  Digital services that broadcast games online through apps and websites.
                </p>

              </div>

              <div className="bg-white border border-[#ece7e2] rounded-2xl p-6">

                <p className="font-semibold mb-2">
                  Media Rights
                </p>

                <p className="text-gray-700">
                  Contracts allowing networks and platforms to broadcast sports content.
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
              Sports leagues are expected to continue prioritizing
              streaming partnerships and global digital distribution.
            </p>

            <p className="text-lg leading-9 text-gray-700">
              Analysts believe future sports broadcasts will become
              increasingly interactive, mobile-focused, and personalized.
            </p>

          </div>

          {/* Sources */}
          <div>

            <h2 className="text-4xl font-black mb-6">
              Sources & Reporting
            </h2>

            <div className="space-y-4">

              <a
                href="https://www.espn.com"
                target="_blank"
                className="block bg-white border border-[#ece7e2] rounded-2xl p-5 hover:shadow-lg transition"
              >
                ESPN Coverage →
              </a>

              <a
                href="https://theathletic.com"
                target="_blank"
                className="block bg-white border border-[#ece7e2] rounded-2xl p-5 hover:shadow-lg transition"
              >
                The Athletic Reporting →
              </a>

              <a
                href="https://apnews.com"
                target="_blank"
                className="block bg-white border border-[#ece7e2] rounded-2xl p-5 hover:shadow-lg transition"
              >
                Associated Press Coverage →
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
