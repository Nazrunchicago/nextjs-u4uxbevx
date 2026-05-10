export default function FundraiserPage() {
  const breakdown = [
    ['Chicago Marathon Entry', '£350'],
    ['Flights UK → Chicago', '£800'],
    ['Accommodation', '£1,300'],
    ['Transport + Race Essentials', '£300'],
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/30 via-black to-black" />

        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32">
          <p className="uppercase tracking-[0.3em] text-sm text-zinc-400 mb-4">
            Naz (Papi) Chicago Marathon 2026
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-none mb-6">
            From London <br /> to Chicago.
          </h1>

          <p className="text-xl md:text-2xl text-zinc-300 font-medium mb-8">
            Celebrating 3 Years Sober
          </p>

          <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl mb-10">
            This October I’ll be running the Chicago Marathon to celebrate three
            years sober. I’m raising £2,750 to cover marathon entry, flights,
            accommodation, and race expenses. Any extra funds will be donated to
            a mental health association.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://www.gofundme.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-8 py-4 rounded-2xl font-semibold text-lg hover:opacity-90 transition inline-block text-center"
            >
              Donate Now
            </a>

            <a
              href="https://www.instagram.com/the_runner_papi?igsh=MXhwN2F3Njlvc3E1bQ%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white/5 transition inline-block text-center"
            >
              Follow The Journey
            </a>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            ['Fundraising Goal', '£2,750'],
            ['Milestone', '3 Years'],
            ['Race Distance', '26.2'],
            ['Destination', 'Chicago'],
          ].map(([label, value]) => (
            <div
              key={label}
              className="bg-zinc-900 rounded-3xl p-8 border border-white/10"
            >
              <p className="text-zinc-500 text-sm uppercase tracking-widest mb-3">
                {label}
              </p>
              <h2 className="text-4xl font-black">{value}</h2>
            </div>
          ))}
        </div>
      </section>

      {/* STORY */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-white/10">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-red-500 mb-4">
              The Story
            </p>

            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
              More Than <br /> Just A Marathon.
            </h2>
          </div>

          <div className="space-y-6 text-zinc-300 text-lg leading-relaxed">
            <p>
              Sobriety gave me structure, discipline, clarity and purpose.
              Running became one of the strongest tools for maintaining my
              mental health.
            </p>

            <p>
              The Chicago Marathon is proof of how far life can change when you
              keep moving forward one day at a time.
            </p>

            <p>
              Any funds raised above the actual trip costs will be donated to a
              mental health association.
            </p>
          </div>
        </div>
      </section>

      {/* BREAKDOWN */}
      <section className="bg-zinc-950 border-y border-white/10 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <p className="uppercase tracking-[0.3em] text-sm text-red-500 mb-4">
            Fund Breakdown
          </p>

          <h2 className="text-4xl md:text-5xl font-black mb-12">
            Where The Money Goes
          </h2>

          <div className="space-y-5">
            {breakdown.map(([title, amount]) => (
              <div
                key={title}
                className="flex items-center justify-between bg-black rounded-2xl border border-white/10 p-6"
              >
                <p className="text-lg text-zinc-200">{title}</p>
                <p className="text-2xl font-bold">{amount}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between bg-red-500 text-black rounded-2xl p-6">
            <p className="text-xl font-bold uppercase tracking-wide">
              Total Goal
            </p>
            <p className="text-3xl font-black">£2.750</p>
          </div>
        </div>
      </section>

      {/* STRAVA + FUNDRAISING */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-white/10">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-zinc-900 rounded-3xl p-8 border border-white/10">
            <p className="uppercase tracking-[0.3em] text-sm text-orange-500 mb-4">
              Strava Training
            </p>

            <h2 className="text-4xl font-black mb-4">Live Run Updates</h2>

            <p className="text-zinc-400 text-lg mb-6">
              Follow my marathon preparation and latest training sessions.
            </p>

            <a
              href="https://www.strava.com/athletes/54465899?utm_source=ios_share&utm_medium=social&share_sig=D7A0CF601778434709&_branch_match_id=1499323118471496352&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXLy4pSixL1EssKNDLyczL1q9yNTUKDvcwNTRKsq8rSk1LLSrKzEuPTyrKLy9OLbJ1zijKz00FAPMjv%2Bw9AAAA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-orange-500 text-black px-6 py-3 rounded-xl font-bold"
            >
              View My Strava
            </a>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-8 border border-white/10">
            <p className="uppercase tracking-[0.3em] text-sm text-red-500 mb-4">
              Fundraising Progress
            </p>

            <h2 className="text-4xl font-black mb-4">£0 / £2,750</h2>

            <p className="text-zinc-400 text-lg mb-6">
              Live donation totals will appear here once the GoFundMe campaign
              is launched.
            </p>

            <a
              href="https://www.gofundme.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-red-500 text-black px-6 py-3 rounded-xl font-bold"
            >
              Visit GoFundMe
            </a>
          </div>
        </div>
      </section>

      {/* GIVEAWAY */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-[2rem] p-10 md:p-16 text-black">
          <p className="uppercase tracking-[0.3em] text-sm font-semibold mb-4">
            Giveaway
          </p>

          <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            Win A £100 <br /> Bar Tab.
          </h2>

          <p className="text-lg md:text-xl leading-relaxed max-w-3xl mb-8">
            The first 50 people who donate £10 or more will be entered into a
            draw to win a £100 tab at As Above So Below cocktail bar.
          </p>

          <div className="bg-black/10 border border-black/10 rounded-2xl p-6 inline-block">
            <p className="font-semibold text-lg">
              To enter: DM a screenshot of your donation.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-white/10">
        <div className="max-w-5xl mx-auto px-6 py-24 text-center">
          <p className="uppercase tracking-[0.3em] text-sm text-zinc-500 mb-6">
            Support The Journey
          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-none mb-8">
            Help Me Get <br /> To The Start Line.
          </h2>

          <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed mb-12">
            Every donation, repost and share genuinely helps. Thank you for
            being part of this journey.
          </p>

          <a
            href="https://www.gofundme.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black px-10 py-5 rounded-2xl text-xl font-bold hover:opacity-90 transition inline-block"
          >
            Donate To The Campaign
          </a>
        </div>
      </section>
    </div>
  );
}
