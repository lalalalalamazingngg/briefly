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

          <div className="inline-block bg-[#ffe5eb] text-[#b86b84] text-xs font-semibold px-4 py-2 rounded-full mb-6">
            WORLD
          </div>

          <h1 className="text-6xl font-black leading-[1.05] tracking-tight max-w-4xl mb-6">
            Global Climate Summit Opens Amid Growing Pressure
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mb-8">
            Leaders from more than 100 countries gathered this week
            to negotiate updated climate commitments as environmental
            pressure and global temperatures continue rising.
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-gray-500 mb-10">

            <p>8 minute read</p>

            <p>Updated 2 hours ago</p>

            <p>Reuters • BBC • AP • Bloomberg</p>

          </div>

          <img
            src="https://images.unsplash.com/photo-1569163139394-de4e4f43e4e5?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-[520px] object-cover rounded-[2.5rem]"
          />

        </div>

      </section>

      {/* Content */}
      <section className="px-8 pb-24">

        <div className="max-w-3xl mx-auto">

          {/* Quick Summary */}
          <div className="bg-[#fff1f5] border border-[#ffdce6] rounded-[2rem] p-8 mb-14">

            <p className="uppercase tracking-widest text-xs font-semibold text-[#b86b84] mb-4">
              Briefly Summary
            </p>

            <p className="text-lg leading-relaxed text-gray-700">
              Countries are under increasing pressure to reduce emissions
              and accelerate climate policy as scientists continue warning
              about rising temperatures, extreme weather events,
              and long-term environmental risks.
            </p>

          </div>

          {/* What Happened */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              What Happened
            </h2>

            <p className="text-lg leading-9 text-gray-700 mb-6">
              Delegates from more than 100 countries gathered in Geneva
              this week for one of the largest international climate
              conferences in recent years.
            </p>

            <p className="text-lg leading-9 text-gray-700 mb-6">
              Negotiations are primarily focused on updated emissions
              targets, renewable energy investment, and international
              cooperation surrounding climate-related disasters.
            </p>

            <p className="text-lg leading-9 text-gray-700">
              Several nations are also facing growing public pressure
              to accelerate environmental action following record heat,
              floods, droughts, and wildfires across multiple regions.
            </p>

          </div>

          {/* Why It Matters */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              Why It Matters
            </h2>

            <p className="text-lg leading-9 text-gray-700 mb-6">
              Scientists warn that global emissions must decline
              significantly this decade to avoid more severe
              climate-related impacts.
            </p>

            <p className="text-lg leading-9 text-gray-700">
              Decisions made during this summit could influence
              environmental regulations, energy markets,
              international relations, and economic policy
              for years.
            </p>

          </div>

          {/* Key Context */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              Key Context
            </h2>

            <div className="bg-white border border-[#ece7e2] rounded-[2rem] p-8">

              <p className="text-lg leading-9 text-gray-700 mb-6">
                The Paris Agreement, signed in 2015, established
                international goals for limiting global warming
                and reducing greenhouse gas emissions.
              </p>

              <p className="text-lg leading-9 text-gray-700 mb-6">
                Since then, governments have struggled to balance
                environmental goals with economic concerns,
                industrial interests, and energy demand.
              </p>

              <p className="text-lg leading-9 text-gray-700">
                Scientists say current global temperatures are already
                contributing to stronger storms, rising sea levels,
                and increased environmental instability.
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
                  Countries Present
                </p>

                <p className="text-4xl font-black">
                  100+
                </p>

              </div>

              <div className="bg-[#ffe8ef] rounded-2xl p-6">

                <p className="text-sm text-gray-500 mb-2">
                  Temperature Increase
                </p>

                <p className="text-4xl font-black">
                  1.1°C
                </p>

              </div>

              <div className="bg-[#eefbf3] rounded-2xl p-6">

                <p className="text-sm text-gray-500 mb-2">
                  Renewable Investment
                </p>

                <p className="text-4xl font-black">
                  $1T+
                </p>

              </div>

            </div>

          </div>

          {/* Different Perspectives */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              What Different Sources Are Emphasizing
            </h2>

            <div className="space-y-6">

              <div className="bg-white border border-[#ece7e2] rounded-2xl p-6">

                <p className="font-semibold text-lg mb-3">
                  Reuters
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Reuters focused heavily on negotiations between
                  major economies and political disagreements
                  surrounding emissions targets.
                </p>

              </div>

              <div className="bg-white border border-[#ece7e2] rounded-2xl p-6">

                <p className="font-semibold text-lg mb-3">
                  BBC
                </p>

                <p className="text-gray-700 leading-relaxed">
                  BBC emphasized the human consequences of climate
                  change, including heat waves, flooding,
                  and food insecurity.
                </p>

              </div>

              <div className="bg-white border border-[#ece7e2] rounded-2xl p-6">

                <p className="font-semibold text-lg mb-3">
                  Bloomberg
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Bloomberg focused on the economic implications
                  of renewable energy transitions and future
                  energy markets.
                </p>

              </div>

            </div>

          </div>

          {/* Why People Disagree */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              Why People Disagree
            </h2>

            <p className="text-lg leading-9 text-gray-700 mb-6">
              Environmental groups argue governments are not moving
              quickly enough to reduce emissions and transition
              away from fossil fuels.
            </p>

            <p className="text-lg leading-9 text-gray-700">
              Critics of aggressive climate policy warn that rapid
              transitions could increase energy costs, disrupt
              industries, and negatively affect economic growth.
            </p>

          </div>

          {/* Timeline */}
          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              Timeline
            </h2>

            <div className="space-y-8">

              <div className="border-l-2 border-[#ffdce6] pl-5">

                <p className="font-bold mb-2">
                  Monday
                </p>

                <p className="text-gray-700">
                  Delegates arrive in Geneva for opening sessions.
                </p>

              </div>

              <div className="border-l-2 border-[#dfe7ff] pl-5">

                <p className="font-bold mb-2">
                  Tuesday
                </p>

                <p className="text-gray-700">
                  Formal negotiations begin surrounding updated emissions goals.
                </p>

              </div>

              <div className="border-l-2 border-[#dff5e8] pl-5">

                <p className="font-bold mb-2">
                  Wednesday
                </p>

                <p className="text-gray-700">
                  Countries debate renewable funding and policy timelines.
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
              Negotiations are expected to continue throughout the week
              as countries attempt to finalize updated climate commitments.
            </p>

            <p className="text-lg leading-9 text-gray-700">
              Analysts say the summit’s outcomes could shape
              environmental regulation, energy investment,
              and international climate cooperation for years.
            </p>

          </div>

          {/* Sources */}
          <div>

            <h2 className="text-4xl font-black mb-6">
              Sources & Reporting
            </h2>

            <div className="space-y-4">

              <a
                href="https://www.reuters.com"
                target="_blank"
                className="block bg-white border border-[#ece7e2] rounded-2xl p-5 hover:shadow-lg transition"
              >
                Reuters Coverage →
              </a>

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

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}