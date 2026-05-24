const articles = [
  {
    title: "Global Climate Summit Begins",
    source: {
      name: "Reuters",
    },
    category: "Politics",
    description:
      "World leaders gathered to discuss climate policies and emissions goals amid growing international pressure.",
    time: "2 min read",
    bias: "Center",
    url: "#",
  },

  {
    title: "NBA Finals Draw Record Viewership",
    source: {
      name: "ESPN",
    },
    category: "Sports",
    description:
      "The finals saw the highest ratings in years among younger audiences across streaming platforms.",
    time: "1 min read",
    bias: "Center",
    url: "#",
  },

  {
    title: "AI Healthcare Study Shows Major Progress",
    source: {
      name: "BBC",
    },
    category: "Health",
    description:
      "Researchers published new findings on how AI tools may improve early disease detection.",
    time: "3 min read",
    bias: "Center",
    url: "#",
  },

  {
    title: "Global Markets React To Interest Rate Talks",
    source: {
      name: "Bloomberg",
    },
    category: "Business",
    description:
      "Stocks fluctuated after central bank officials hinted at possible policy changes later this year.",
    time: "2 min read",
    bias: "Center",
    url: "#",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f3f3f3] text-black">
      
      {/* Top Black Bar */}
      <div className="bg-black text-white text-sm px-6 py-2 flex justify-between">
        <p>Balanced News</p>
        <p>Live Global Coverage</p>
      </div>

      {/* Navbar */}
      <nav className="bg-white border-b border-gray-300 px-8 py-5 flex items-center justify-between sticky top-0 z-50">
        <div>
          <h1 className="text-4xl font-black tracking-tight">
            BRIEFLY NEWS
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            Simple • Fast • Unbiased
          </p>
        </div>

        <div className="hidden md:flex gap-8 font-medium text-sm uppercase tracking-wide">
          <p className="hover:text-gray-500 cursor-pointer">
            Politics
          </p>

          <p className="hover:text-gray-500 cursor-pointer">
            Business
          </p>

          <p className="hover:text-gray-500 cursor-pointer">
            Sports
          </p>

          <p className="hover:text-gray-500 cursor-pointer">
            Health
          </p>

          <p className="hover:text-gray-500 cursor-pointer">
            Technology
          </p>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-8 py-10 border-b border-gray-300 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">

          <div>
            <p className="uppercase text-sm font-bold text-orange-500 tracking-widest mb-3">
              Top Story
            </p>

            <h2 className="text-5xl font-black leading-tight mb-5">
              News Made Simpler For Everyone
            </h2>

            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Balanced News combines global reporting,
              AI-powered summaries, and multiple perspectives
              into one fast, modern platform.
            </p>

            <button className="bg-black text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition">
              Explore Today’s Headlines
            </button>
          </div>

          <div className="bg-black text-white rounded-3xl p-8 shadow-2xl">
            <p className="uppercase text-sm text-gray-400 mb-3">
              Today’s Focus
            </p>

            <h3 className="text-3xl font-bold mb-4 leading-tight">
              AI summaries help busy readers understand
              global events in under 60 seconds.
            </h3>

            <div className="mt-6 flex gap-4 text-sm">
              <div className="bg-white/10 px-4 py-2 rounded-full">
                Politics
              </div>

              <div className="bg-white/10 px-4 py-2 rounded-full">
                World News
              </div>

              <div className="bg-white/10 px-4 py-2 rounded-full">
                AI Summaries
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* News Feed */}
      <section className="max-w-7xl mx-auto px-8 py-12">

        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-black">
            Latest Headlines
          </h2>

          <p className="text-gray-500 uppercase text-sm tracking-wide">
            Updated Live
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">

          {articles.map((article, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl transition duration-300 border border-gray-200"
            >

              <div className="flex items-center justify-between mb-5">

                <div className="flex gap-3 items-center">

                  <span className="bg-black text-white text-xs px-3 py-1 rounded-full uppercase tracking-wide">
                    {article.category}
                  </span>

                  <span className="text-gray-500 text-sm">
                    {article.time}
                  </span>

                </div>

                <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-semibold">
                  {article.bias}
                </span>

              </div>

              <h3 className="text-3xl font-bold leading-tight mb-4 hover:text-gray-600 cursor-pointer transition">
                {article.title}
              </h3>

              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                {article.description}
              </p>

              <div className="flex items-center justify-between border-t pt-5">

                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide">
                    Source
                  </p>

                  <p className="font-semibold">
                    {article.source.name}
                  </p>
                </div>

                <a
                  href={article.url}
                  className="font-semibold hover:underline"
                >
                  Read More →
                </a>

              </div>

            </div>
          ))}

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white mt-16 px-8 py-12">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">

          <div>
            <h2 className="text-2xl font-black mb-3">
              BALANCED NEWS
            </h2>

            <p className="text-gray-400 max-w-md leading-relaxed">
              A modern news platform designed to simplify
              information, reduce bias, and make global
              events accessible for everyone.
            </p>
          </div>

          <div className="flex gap-12">

            <div>
              <p className="font-bold mb-3">
                Sections
              </p>

              <div className="space-y-2 text-gray-400">
                <p>Politics</p>
                <p>Business</p>
                <p>Sports</p>
                <p>Health</p>
              </div>
            </div>

            <div>
              <p className="font-bold mb-3">
                Features
              </p>

              <div className="space-y-2 text-gray-400">
                <p>AI Summaries</p>
                <p>Bias Labels</p>
                <p>Quick Reads</p>
                <p>Global Coverage</p>
              </div>
            </div>

          </div>
        </div>
      </footer>
    </main>
  );
}