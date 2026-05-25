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

          <div className="inline-block bg-[#eefbf3] text-[#3c8b61] text-xs font-semibold px-4 py-2 rounded-full mb-6">
            MARKETS
          </div>

          <h1 className="text-6xl font-black leading-[1.05] tracking-tight max-w-4xl mb-6">
            Global Markets React To Interest Rate Signals
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mb-8">
            Investors continue monitoring inflation data and central bank
            policy decisions as uncertainty surrounding future rate cuts grows.
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-gray-500 mb-10">
            <p>4 minute read</p>
            <p>Updated 45 minutes ago</p>
            <p>Bloomberg • CNBC • Reuters</p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-[520px] object-cover rounded-[2.5rem]"
          />

        </div>

      </section>

      <section className="px-8 pb-24">

        <div className="max-w-3xl mx-auto">

          <div className="bg-[#eefbf3] border border-[#d9f2e4] rounded-[2rem] p-8 mb-12">

            <p className="uppercase tracking-widest text-xs font-semibold text-[#3c8b61] mb-4">
              Briefly Summary
            </p>

            <p className="text-lg leading-relaxed text-gray-700">
              Markets fluctuated after investors reacted to new inflation
              reports and comments from central bank officials regarding
              future interest rate policy.
            </p>

          </div>

          <h2 className="text-3xl font-black mb-5">
            Why Investors Care
          </h2>

          <p className="text-lg leading-9 text-gray-700 mb-10">
            Interest rates influence borrowing costs, mortgages,
            investment activity, and consumer spending. Even small
            policy shifts can significantly impact global markets.
          </p>

        </div>

      </section>

    </main>
  );
}