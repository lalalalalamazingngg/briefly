import Link from "next/link";
import { getNews } from "./lib/news";

export default async function Home() {

  const articles = await getNews();

  return (
    <main className="min-h-screen bg-[#faf7f5] text-[#1a1a1a]">

      {/* Hero */}
      <section className="px-8 pt-16 pb-20 border-b border-[#ece7e2]">

        <div className="max-w-7xl mx-auto">

          <div className="flex justify-between items-center mb-10">

            <h1 className="text-6xl md:text-7xl font-black tracking-tight">
              BRIEFLY
            </h1>

            <p className="text-sm text-gray-500 max-w-[200px] text-right leading-relaxed">
              AI-powered debriefs designed to help you understand the world faster.
            </p>

          </div>

          <div className="grid lg:grid-cols-2 gap-10">

            <Link
              href="/briefing/climate-summit"
              className="group bg-white border border-[#ece7e2] rounded-[2.5rem] overflow-hidden hover:shadow-2xl transition duration-300"
            >

              <img
                src="https://images.unsplash.com/photo-1569163139394-de4e4f43e4e5?q=80&w=1600&auto=format&fit=crop"
                className="w-full h-[420px] object-cover group-hover:scale-[1.02] transition duration-500"
              />

              <div className="p-10">

                <p className="text-sm font-semibold text-[#b86b84] mb-5">
                  WORLD
                </p>

                <h2 className="text-5xl font-black leading-tight mb-6">
                  Global Climate Summit Opens Amid Growing Pressure
                </h2>

                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Leaders gathered this week to negotiate updated climate goals
                  as environmental concerns continue rising globally.
                </p>

                <div className="text-sm text-gray-400">
                  8 minute read
                </div>

              </div>

            </Link>

            <div className="grid gap-8">

              <Link
                href="/briefing/ai-healthcare"
                className="bg-white border border-[#ece7e2] rounded-[2rem] overflow-hidden hover:shadow-2xl transition duration-300"
              >

                <div className="grid md:grid-cols-2">

                  <img
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1600&auto=format&fit=crop"
                    className="w-full h-full min-h-[240px] object-cover"
                  />

                  <div className="p-8">

                    <p className="text-sm font-semibold text-[#4f7cab] mb-4">
                      TECHNOLOGY
                    </p>

                    <h3 className="text-3xl font-black leading-tight mb-5">
                      AI Tools Continue Expanding Across Healthcare
                    </h3>

                    <p className="text-gray-600 leading-relaxed mb-6">
                      Hospitals and researchers increasingly adopt AI systems
                      for diagnostics and patient care.
                    </p>

                    <div className="text-sm text-gray-400">
                      9 minute read
                    </div>

                  </div>

                </div>

              </Link>

              <Link
                href="/briefing/global-markets"
                className="bg-white border border-[#ece7e2] rounded-[2rem] overflow-hidden hover:shadow-2xl transition duration-300"
              >

                <div className="grid md:grid-cols-2">

                  <img
                    src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1600&auto=format&fit=crop"
                    className="w-full h-full min-h-[240px] object-cover"
                  />

                  <div className="p-8">

                    <p className="text-sm font-semibold text-[#3c8b61] mb-4">
                      MARKETS
                    </p>

                    <h3 className="text-3xl font-black leading-tight mb-5">
                      Global Markets React To Interest Rate Signals
                    </h3>

                    <p className="text-gray-600 leading-relaxed mb-6">
                      Investors continue monitoring inflation data
                      and central bank policy decisions.
                    </p>

                    <div className="text-sm text-gray-400">
                      8 minute read
                    </div>

                  </div>

                </div>

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-8 py-20 space-y-24">

        {/* Science */}
        <div>

          <div className="flex justify-between items-center mb-8">

            <h2 className="text-3xl font-black">
              Science
            </h2>

            <p className="text-sm text-gray-400">
              Discovery & research
            </p>

          </div>

          <Link
            href="/briefing/ocean-species"
            className="grid lg:grid-cols-2 bg-white border border-[#ece7e2] rounded-[2rem] overflow-hidden hover:shadow-2xl transition"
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
                Marine researchers documented several previously unknown species
                during a Pacific Ocean expedition.
              </p>

              <div className="text-sm text-gray-400">
                9 minute read
              </div>

            </div>

          </Link>

        </div>

        {/* Sports */}
        <div>

          <div className="flex justify-between items-center mb-8">

            <h2 className="text-3xl font-black">
              Sports
            </h2>

            <p className="text-sm text-gray-400">
              Competition & media
            </p>

          </div>

          <Link
            href="/briefing/nba-finals"
            className="grid lg:grid-cols-2 bg-white border border-[#ece7e2] rounded-[2rem] overflow-hidden hover:shadow-2xl transition"
          >

            <img
              src="https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1600&auto=format&fit=crop"
              className="w-full h-full object-cover min-h-[320px]"
            />

            <div className="p-8">

              <p className="text-sm text-[#c47d3f] font-semibold mb-4">
                SPORTS
              </p>

              <h3 className="text-4xl font-black leading-tight mb-5">
                NBA Finals Draw Record Global Viewership
              </h3>

              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                The NBA Finals generated major engagement across streaming
                and social media platforms.
              </p>

              <div className="text-sm text-gray-400">
                8 minute read
              </div>

            </div>

          </Link>

        </div>

        {/* Politics */}
        <div>

          <div className="flex justify-between items-center mb-8">

            <h2 className="text-3xl font-black">
              Politics
            </h2>

            <p className="text-sm text-gray-400">
              Elections & diplomacy
            </p>

          </div>

          <Link
            href="/briefing/global-elections"
            className="grid lg:grid-cols-2 bg-white border border-[#ece7e2] rounded-[2rem] overflow-hidden hover:shadow-2xl transition"
          >

            <img
              src="https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?q=80&w=1600&auto=format&fit=crop"
              className="w-full h-full object-cover min-h-[320px]"
            />

            <div className="p-8">

              <p className="text-sm text-[#8d5cab] font-semibold mb-4">
                POLITICS
              </p>

              <h3 className="text-4xl font-black leading-tight mb-5">
                Global Elections Reshape International Alliances
              </h3>

              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Elections across multiple nations are influencing diplomacy,
                trade, and international cooperation.
              </p>

              <div className="text-sm text-gray-400">
                8 minute read
              </div>

            </div>

          </Link>

        </div>

        {/* Health */}
        <div>

          <div className="flex justify-between items-center mb-8">

            <h2 className="text-3xl font-black">
              Health
            </h2>

            <p className="text-sm text-gray-400">
              Medicine & research
            </p>

          </div>

          <Link
            href="/briefing/cancer-detection"
            className="grid lg:grid-cols-2 bg-white border border-[#ece7e2] rounded-[2rem] overflow-hidden hover:shadow-2xl transition"
          >

            <img
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1600&auto=format&fit=crop"
              className="w-full h-full object-cover min-h-[320px]"
            />

            <div className="p-8">

              <p className="text-sm text-[#c45b7b] font-semibold mb-4">
                HEALTH
              </p>

              <h3 className="text-4xl font-black leading-tight mb-5">
                Researchers Announce Breakthrough In Cancer Detection
              </h3>

              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Scientists unveiled a screening method that may improve
                early-stage cancer diagnosis.
              </p>

              <div className="text-sm text-gray-400">
                7 minute read
              </div>

            </div>

          </Link>

        </div>

        {/* Business */}
        <div>

          <div className="flex justify-between items-center mb-8">

            <h2 className="text-3xl font-black">
              Business
            </h2>

            <p className="text-sm text-gray-400">
              Companies & technology
            </p>

          </div>

          <Link
            href="/briefing/ai-hiring-race"
            className="grid lg:grid-cols-2 bg-white border border-[#ece7e2] rounded-[2rem] overflow-hidden hover:shadow-2xl transition"
          >

            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop"
              className="w-full h-full object-cover min-h-[320px]"
            />

            <div className="p-8">

              <p className="text-sm text-[#3c8b61] font-semibold mb-4">
                BUSINESS
              </p>

              <h3 className="text-4xl font-black leading-tight mb-5">
                Major Tech Companies Continue AI Hiring Race
              </h3>

              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Technology companies continue aggressively competing
                for AI talent and infrastructure.
              </p>

              <div className="text-sm text-gray-400">
                6 minute read
              </div>

            </div>

          </Link>

        </div>

        {/* Culture */}
        <div>

          <div className="flex justify-between items-center mb-8">

            <h2 className="text-3xl font-black">
              Culture
            </h2>

            <p className="text-sm text-gray-400">
              Entertainment & media
            </p>

          </div>

          <Link
            href="/briefing/streaming-sports"
            className="grid lg:grid-cols-2 bg-white border border-[#ece7e2] rounded-[2rem] overflow-hidden hover:shadow-2xl transition"
          >

            <img
              src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1600&auto=format&fit=crop"
              className="w-full h-full object-cover min-h-[320px]"
            />

            <div className="p-8">

              <p className="text-sm text-[#a56ab8] font-semibold mb-4">
                CULTURE
              </p>

              <h3 className="text-4xl font-black leading-tight mb-5">
                Streaming Platforms Compete For Live Sports Rights
              </h3>

              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Streaming companies continue investing heavily
                in exclusive sports broadcasting rights.
              </p>

              <div className="text-sm text-gray-400">
                6 minute read
              </div>

            </div>

          </Link>

        </div>

      </section>

      {/* Live Headlines */}
      <section className="max-w-7xl mx-auto px-8 pb-24">

        <div className="flex justify-between items-center mb-10">

          <h2 className="text-4xl font-black">
            Live Headlines
          </h2>

          <p className="text-gray-400">
            Updated in real time
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {articles?.map((article: any, index: number) => (

            <a
              key={index}
              href={article.url}
              target="_blank"
              className="bg-white border border-[#ece7e2] rounded-[2rem] overflow-hidden hover:shadow-2xl transition"
            >

              <img
                src={article.image}
                className="w-full h-[260px] object-cover"
              />

              <div className="p-8">

                <p className="text-sm text-gray-400 mb-4">
                  {article.source.name}
                </p>

                <h3 className="text-3xl font-black leading-tight mb-5">
                  {article.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {article.description}
                </p>

              </div>

            </a>

          ))}

        </div>

      </section>

    </main>
  );
}
