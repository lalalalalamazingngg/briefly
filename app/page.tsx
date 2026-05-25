import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf7f5] text-[#1a1a1a]">

      {/* Top Bar */}
      <div className="bg-[#1d1d1d] text-white px-6 py-3 flex justify-between text-sm">

        <p className="font-medium">
          Briefly
        </p>

        <p className="text-gray-300">
          A calmer way to understand the world
        </p>

      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-[#ece7e2] px-8 py-5">

        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <div>

            <h1 className="text-4xl font-black tracking-tight">
              BRIEFLY
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Modern news, thoughtfully simplified.
            </p>

          </div>

          <div className="hidden md:flex gap-8 text-sm text-gray-600 font-medium">

            <button className="hover:text-black transition">
              World
            </button>

            <button className="hover:text-black transition">
              Technology
            </button>

            <button className="hover:text-black transition">
              Markets
            </button>

            <button className="hover:text-black transition">
              Science
            </button>

            <button className="hover:text-black transition">
              Sports
            </button>

          </div>

        </div>

      </nav>

      {/* Trending */}
      <div className="border-b border-[#ece7e2] bg-white px-8 py-3 overflow-x-auto">

        <div className="max-w-7xl mx-auto flex gap-4 text-sm whitespace-nowrap">

          <span className="font-semibold text-[#5b6ea6]">
            Trending
          </span>

          <p className="text-gray-600">
            Climate Summit
          </p>

          <p className="text-gray-600">
            AI Healthcare
          </p>

          <p className="text-gray-600">
            Interest Rates
          </p>

          <p className="text-gray-600">
            NBA Finals
          </p>

          <p className="text-gray-600">
            Ocean Research
          </p>

        </div>

      </div>

      {/* Hero */}
      <section className="px-8 py-14">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8">

          <div className="bg-white rounded-[2.5rem] p-10 border border-[#efe7e3] shadow-sm">

            <div className="inline-block bg-[#ffe5eb] text-[#b86b84] text-xs font-semibold px-4 py-2 rounded-full mb-6">
              DAILY BRIEFING
            </div>

            <h2 className="text-6xl font-black leading-[1.05] tracking-tight mb-6">
              Understand the world without the noise.
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-xl">
              Briefly gathers reporting from multiple sources and transforms
              it into concise, balanced debriefs designed for modern readers.
            </p>

            <a
              href="#stories"
              className="inline-block bg-[#1d1d1d] text-white px-7 py-4 rounded-full font-semibold hover:bg-black transition"
            >
              Explore Stories
            </a>

          </div>

          <div className="bg-gradient-to-br from-[#dfefff] to-[#f8e8ff] rounded-[2.5rem] p-10">

            <div className="inline-block bg-white/70 text-[#5b6ea6] text-xs font-semibold px-4 py-2 rounded-full mb-6">
              AI SUMMARIES
            </div>

            <h3 className="text-4xl font-black leading-tight mb-5">
              Multiple perspectives, one clear understanding.
            </h3>

            <p className="text-gray-700 text-lg leading-relaxed">
              Every Briefly debrief combines reporting from trusted outlets
              into a faster, easier way to stay informed.
            </p>

          </div>

        </div>

      </section>

      {/* Featured Story */}
      <section className="max-w-7xl mx-auto px-8 pb-16">

        <Link
          href="/briefing/climate-summit"
          className="grid lg:grid-cols-2 gap-10 bg-white border border-[#efe7e3] rounded-[2.5rem] overflow-hidden hover:shadow-2xl transition duration-300"
        >

          <img
            src="https://images.unsplash.com/photo-1569163139394-de4e4f43e4e5?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-full object-cover min-h-[500px]"
          />

          <div className="p-10 flex flex-col justify-center">

            <div className="inline-block bg-[#ffe5eb] text-[#b86b84] text-xs font-semibold px-4 py-2 rounded-full mb-6 w-fit">
              FEATURED STORY
            </div>

            <h2 className="text-5xl font-black leading-tight mb-6">
              Global Climate Summit Opens Amid Growing Pressure
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Leaders from more than 100 countries gathered this week
              to negotiate updated climate commitments as scientists
              continue warning about rising global temperatures.
            </p>

            <div className="flex gap-6 text-sm text-gray-400 mb-8">

              <p>6 minute read</p>

              <p>Reuters • BBC • AP</p>

            </div>

            <div className="bg-[#edf2ff] text-[#5b6ea6] px-6 py-4 rounded-full font-semibold w-fit">
              Read Full Debrief →
            </div>

          </div>

        </Link>

      </section>

      {/* Stories */}
      <section
        id="stories"
        className="max-w-7xl mx-auto px-8 pb-24"
      >

        <div className="space-y-20">

          {/* Technology */}
          <div>

            <div className="flex justify-between items-center mb-8">

              <h2 className="text-3xl font-black">
                Technology
              </h2>

              <p className="text-sm text-gray-400">
                AI, innovation & emerging tech
              </p>

            </div>

            <Link
              href="/briefing/ai-healthcare"
              className="grid lg:grid-cols-2 bg-white border border-[#efe7e3] rounded-[2rem] overflow-hidden hover:shadow-2xl transition"
            >

              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1600&auto=format&fit=crop"
                className="w-full h-full object-cover min-h-[320px]"
              />

              <div className="p-8">

                <p className="text-sm text-[#4f7cab] font-semibold mb-4">
                  TECHNOLOGY
                </p>

                <h3 className="text-4xl font-black leading-tight mb-5">
                  AI Tools Continue Expanding Across Healthcare
                </h3>

                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Hospitals and researchers continue integrating AI
                  systems into diagnostics and patient care.
                </p>

                <div className="text-sm text-gray-400">
                  5 minute read
                </div>

              </div>

            </Link>

          </div>

          {/* Markets */}
          <div>

            <div className="flex justify-between items-center mb-8">

              <h2 className="text-3xl font-black">
                Markets
              </h2>

              <p className="text-sm text-gray-400">
                Business, finance & the economy
              </p>

            </div>

            <Link
              href="/briefing/global-markets"
              className="grid lg:grid-cols-2 bg-white border border-[#efe7e3] rounded-[2rem] overflow-hidden hover:shadow-2xl transition"
            >

              <img
                src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1600&auto=format&fit=crop"
                className="w-full h-full object-cover min-h-[320px]"
              />

              <div className="p-8">

                <p className="text-sm text-[#3c8b61] font-semibold mb-4">
                  MARKETS
                </p>

                <h3 className="text-4xl font-black leading-tight mb-5">
                  Global Markets React To Interest Rate Signals
                </h3>

                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Investors continue monitoring inflation and central bank policy decisions.
                </p>

                <div className="text-sm text-gray-400">
                  4 minute read
                </div>

              </div>

            </Link>

          </div>

          {/* Science */}
          <div>

            <div className="flex justify-between items-center mb-8">

              <h2 className="text-3xl font-black">
                Science
              </h2>

              <p className="text-sm text-gray-400">
                Discoveries, climate & research
              </p>

            </div>

            <Link
              href="/briefing/ocean-species"
              className="grid lg:grid-cols-2 bg-white border border-[#efe7e3] rounded-[2rem] overflow-hidden hover:shadow-2xl transition"
            >

              <img
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1600&auto=format&fit=crop"
                className="w-full h-full object-cover min-h-[320px]"
              />

              <div className="p-8">

                <p className="text-sm text-[#3f84a0] font-semibold mb-4">
                  SCIENCE
                </p>

                <h3 className="text-4xl font-black leading-tight mb-5">
                  Scientists Discover New Deep Ocean Species
                </h3>

                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Marine researchers documented several previously unknown species.
                </p>

                <div className="text-sm text-gray-400">
                  7 minute read
                </div>

              </div>

            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}