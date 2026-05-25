const articles = [
  {
    title: "Global Climate Summit Begins",
    source: { name: "Reuters" },
    category: "World",
    description:
      "World leaders gathered to discuss climate policies and emissions goals amid growing international pressure.",
    time: "2 min read",
    url: "https://www.reuters.com",
  },

  {
    title: "AI Healthcare Study Shows Major Progress",
    source: { name: "BBC" },
    category: "Tech & AI",
    description:
      "Researchers published new findings on how AI tools may improve early disease detection.",
    time: "3 min read",
    url: "https://www.bbc.com",
  },

  {
    title: "Global Markets React To Interest Rate Talks",
    source: { name: "Bloomberg" },
    category: "Markets",
    description:
      "Stocks fluctuated after central bank officials hinted at possible policy changes later this year.",
    time: "2 min read",
    url: "https://www.bloomberg.com",
  },

  {
    title: "NBA Finals Draw Record Viewership",
    source: { name: "ESPN" },
    category: "Sports",
    description:
      "The finals saw the highest ratings in years among younger audiences across streaming platforms.",
    time: "1 min read",
    url: "https://www.espn.com",
  },

  {
    title: "Scientists Discover New Ocean Species",
    source: { name: "National Geographic" },
    category: "Science",
    description:
      "Marine researchers uncovered several previously undocumented species deep in the Pacific Ocean.",
    time: "4 min read",
    url: "https://www.nationalgeographic.com",
  },

  {
    title: "Fashion Industry Moves Toward Sustainability",
    source: { name: "Vogue" },
    category: "Culture",
    description:
      "Luxury brands are increasingly adopting sustainable production methods and recycled materials.",
    time: "2 min read",
    url: "https://www.vogue.com",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf7f5] text-[#1a1a1a]">

      {/* Top Bar */}
      <div className="bg-[#1c1c1c] text-[#f8f5f2] text-sm px-6 py-3 flex justify-between">
        <p className="font-medium">Briefly</p>

        <p className="text-gray-300">
          Calm news for busy people
        </p>
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-[#ece7e2] px-8 py-5 flex items-center justify-between">

        <div>
          <h1 className="text-4xl font-black tracking-tight">
            BRIEFLY
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Modern global news, simplified.
          </p>
        </div>

        <div className="hidden md:flex gap-7 text-sm font-medium text-gray-600">
          <p className="hover:text-black cursor-pointer transition">
            World
          </p>

          <p className="hover:text-black cursor-pointer transition">
            Markets
          </p>

          <p className="hover:text-black cursor-pointer transition">
            Tech & AI
          </p>

          <p className="hover:text-black cursor-pointer transition">
            Culture
          </p>

          <p className="hover:text-black cursor-pointer transition">
            Science
          </p>
        </div>

      </nav>

      {/* Hero */}
      <section className="px-8 py-14">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8">

          {/* Left Hero */}
          <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-[#efe7e3]">

            <div className="inline-block bg-[#ffe3ea] text-[#cc6f8d] text-xs font-semibold px-4 py-2 rounded-full mb-5">
              TODAY’S TOP STORY
            </div>

            <h2 className="text-6xl font-black leading-[1.05] tracking-tight mb-6">
              News that feels lighter, clearer, and easier to follow.
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-xl">
              Briefly brings together global headlines, AI-powered summaries,
              and thoughtful design into one calm modern reading experience.
            </p>

            <button className="bg-[#1c1c1c] hover:bg-black transition text-white px-7 py-4 rounded-full font-semibold shadow-lg">
              Explore Today’s Stories
            </button>

          </div>

          {/* Right Feature Card */}
          <div className="bg-gradient-to-br from-[#dfefff] to-[#f7e8ff] rounded-[2.5rem] p-10 flex flex-col justify-between shadow-sm border border-white">

            <div>

              <div className="inline-block bg-white/70 backdrop-blur-md text-[#5b6ea6] text-xs font-semibold px-4 py-2 rounded-full mb-6">
                AI SUMMARIES
              </div>

              <h3 className="text-4xl font-black leading-tight mb-5">
                Understand major stories in under 60 seconds.
              </h3>

              <p className="text-gray-700 leading-relaxed text-lg">
                Briefly transforms overwhelming headlines into fast,
                approachable updates designed for everyday readers.
              </p>

            </div>

            <div className="flex flex-wrap gap-3 mt-10">

              <div className="bg-white/70 px-4 py-2 rounded-full text-sm">
                Global News
              </div>

              <div className="bg-white/70 px-4 py-2 rounded-full text-sm">
                Quick Reads
              </div>

              <div className="bg-white/70 px-4 py-2 rounded-full text-sm">
                Balanced Coverage
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Headlines */}
      <section className="max-w-7xl mx-auto px-8 pb-20">

        <div className="flex justify-between items-center mb-10">

          <div>
            <h2 className="text-4xl font-black mb-2">
              Latest Stories
            </h2>

            <p className="text-gray-500">
              Curated updates from around the world
            </p>
          </div>

          <div className="hidden md:block text-sm text-gray-400 uppercase tracking-widest">
            Updated Live
          </div>

        </div>

        <div className="grid lg:grid-cols-2 gap-7">

          {articles.map((article, index) => (

            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              className="group bg-white rounded-[2rem] p-8 border border-[#efe7e3] hover:shadow-2xl hover:-translate-y-1 transition duration-300"
            >

              <div className="flex items-center justify-between mb-6">

                <div className="flex gap-3 items-center">

                  <span className="bg-[#edf2ff] text-[#5b6ea6] text-xs font-semibold px-4 py-2 rounded-full">
                    {article.category}
                  </span>

                  <span className="text-sm text-gray-400">
                    {article.time}
                  </span>

                </div>

                <div className="w-3 h-3 rounded-full bg-[#ffd7e2]"></div>

              </div>

              <h3 className="text-3xl font-black leading-tight mb-5 group-hover:text-[#5b6ea6] transition">
                {article.title}
              </h3>

              <p className="text-gray-600 leading-relaxed text-lg mb-8">
                {article.description}
              </p>

              <div className="flex items-center justify-between pt-5 border-t border-[#f2ece8]">

                <div>

                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">
                    Source
                  </p>

                  <p className="font-semibold">
                    {article.source.name}
                  </p>

                </div>

                <button className="bg-[#edf2ff] text-[#5b6ea6] px-5 py-3 rounded-full font-semibold hover:bg-[#dfe7ff] transition">
                  ✨ Read Briefly
                </button>

              </div>

            </a>

          ))}

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-[#ece7e2] bg-white px-8 py-14">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10">

          <div>

            <h2 className="text-3xl font-black mb-4">
              BRIEFLY
            </h2>

            <p className="text-gray-500 leading-relaxed max-w-md">
              A calmer way to stay informed. Briefly combines modern design,
              global journalism, and AI-powered summaries into one thoughtful
              news experience.
            </p>

          </div>

          <div className="flex gap-16">

            <div>

              <p className="font-bold mb-4">
                Explore
              </p>

              <div className="space-y-3 text-gray-500">
                <p>World</p>
                <p>Markets</p>
                <p>Technology</p>
                <p>Culture</p>
              </div>

            </div>

            <div>

              <p className="font-bold mb-4">
                Features
              </p>

              <div className="space-y-3 text-gray-500">
                <p>AI Summaries</p>
                <p>Quick Reads</p>
                <p>Balanced Coverage</p>
                <p>Global Updates</p>
              </div>

            </div>

          </div>

        </div>

      </footer>

    </main>
  );
}