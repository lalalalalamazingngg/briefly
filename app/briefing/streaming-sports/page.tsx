export default function Page() {
  return (
    <main className="min-h-screen bg-[#faf7f5] text-[#1a1a1a]">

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

      <section className="px-8 pt-14 pb-10">

        <div className="max-w-5xl mx-auto">

          <div className="inline-block bg-[#f4ebff] text-[#a56ab8] text-xs font-semibold px-4 py-2 rounded-full mb-6">
            CULTURE
          </div>

          <h1 className="text-6xl font-black leading-[1.05] tracking-tight max-w-4xl mb-6">
            Streaming Platforms Compete For Live Sports Rights
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mb-8">
            Streaming companies continue investing heavily in exclusive
            sports broadcasting agreements.
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-gray-500 mb-10">
            <p>6 minute read</p>
            <p>Updated today</p>
            <p>Variety • CNBC • Bloomberg</p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-[520px] object-cover rounded-[2.5rem]"
          />

        </div>

      </section>

      <section className="px-8 pb-24">

        <div className="max-w-3xl mx-auto">

          <div className="bg-[#f6efff] border border-[#eadbff] rounded-[2rem] p-8 mb-16">

            <p className="uppercase tracking-widest text-xs font-semibold text-[#a56ab8] mb-4">
              Briefly Summary
            </p>

            <p className="text-lg leading-relaxed text-gray-700">
              Streaming companies are competing aggressively for sports rights
              as live events remain one of the most valuable forms of entertainment.
            </p>

          </div>

          <div className="mb-16">

            <h2 className="text-4xl font-black mb-6">
              Why Sports Matter To Streaming
            </h2>

            <p className="text-lg leading-9 text-gray-700 mb-6">
              Live sports attract consistent audiences and encourage
              long-term subscriber retention.
            </p>

            <p className="text-lg leading-9 text-gray-700">
              Analysts believe sports broadcasting will remain a major
              battleground among streaming platforms.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}