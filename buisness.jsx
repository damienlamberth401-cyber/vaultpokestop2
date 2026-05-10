export default function VaultPokeStop() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Header */}
      <header className="border-b border-red-900 p-6 flex justify-between items-center bg-gradient-to-r from-black to-red-950 shadow-2xl">
        <div className="flex items-center gap-4">
          <img
            src="/a_dark_black_background_logo_illustration_overall.png"
            alt="VaultPokeStop Logo"
            className="w-20 h-20 object-contain rounded-2xl border border-red-900 shadow-xl"
          />

          <div>
            <h1 className="text-4xl font-bold text-red-600 tracking-wide">
              VaultPokeStop
            </h1>
          <p className="text-gray-300 mt-1 text-sm">
              Pokémon Cards • Collecting • Community
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <a
            href="https://www.tiktok.com/@vaultpokestop"
            target="_blank"
            className="bg-red-700 hover:bg-red-600 transition px-4 py-2 rounded-2xl shadow-lg"
          >
            TikTok
          </a>

          <a
            href="mailto:damienlamberth401@gmail.com"
            className="bg-gray-800 hover:bg-gray-700 transition px-4 py-2 rounded-2xl shadow-lg"
          >
            Gmail
          </a>

          <a
            href="#story"
            className="bg-red-950 hover:bg-red-900 transition px-4 py-2 rounded-2xl shadow-lg"
          >
            Backstory
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24">
        <img
          src="/a_dark_black_background_logo_illustration_overall.png"
          alt="VaultPokeStop Main Logo"
          className="w-72 md:w-96 mb-10 drop-shadow-2xl"
        />

        <h2 className="text-6xl font-extrabold text-red-500 drop-shadow-lg mb-6">
          Enter The Vault
        </h2>

        <p className="max-w-2xl text-gray-300 text-lg leading-relaxed mb-10">
          A Pokémon business built for collectors, kids, and real fans.
          No scalping. No greed. Just passion for Pokémon.
        </p>

        <a
          href="#vault"
          className="bg-red-700 hover:bg-red-600 text-white text-2xl font-bold px-10 py-5 rounded-3xl shadow-red-900 shadow-2xl transition transform hover:scale-105"
        >
          LOOK IN THE VAULT!
        </a>
      </section>

      {/* Vault Options */}
      <section
        id="vault"
        className="px-6 py-20 bg-gradient-to-b from-black to-red-950"
      >
        <h3 className="text-4xl font-bold text-center text-red-500 mb-14">
          Vault Categories
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-gray-900 border border-red-900 p-8 rounded-3xl shadow-xl hover:scale-105 transition">
            <h4 className="text-3xl font-bold text-red-400 mb-3">1. Singles</h4>
            <p className="text-gray-300">
              Individual Pokémon cards for collectors and battlers.
            </p>
          </div>

          <div className="bg-gray-900 border border-red-900 p-8 rounded-3xl shadow-xl hover:scale-105 transition">
            <h4 className="text-3xl font-bold text-red-400 mb-3">2. Graded</h4>
            <p className="text-gray-300">
              PSA and professionally graded Pokémon cards.
            </p>
          </div>

          <div className="bg-gray-900 border border-red-900 p-8 rounded-3xl shadow-xl hover:scale-105 transition">
            <h4 className="text-3xl font-bold text-red-400 mb-3">3. Packs / Boxes</h4>
            <p className="text-gray-300">
              Booster packs, elite trainer boxes, and sealed products.
            </p>
          </div>

          <div className="bg-gray-900 border border-red-900 p-8 rounded-3xl shadow-xl hover:scale-105 transition">
            <h4 className="text-3xl font-bold text-red-400 mb-3">4. Bulk</h4>
            <p className="text-gray-300">
              Bulk cards for players, collectors, and future trades.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="px-6 py-24 bg-black">
        <div className="max-w-4xl mx-auto bg-gray-950 border border-red-900 rounded-3xl p-10 shadow-2xl">
          <h3 className="text-4xl font-bold text-red-500 mb-8 text-center">
            The Vault Story
          </h3>

          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            This business was started when I was 14.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            This business goes against scalpers and people that buy just to resell and take products away from kids during restocks from stores like Target and other major retailers.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed">
            Every order comes with one promo card included. It could be anything from a full art to an EX card — so choose wisely.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-red-900 py-8 text-center bg-black text-gray-500">
        <p>© 2026 VaultPokeStop</p>
        <p className="mt-2 text-sm">
          This site is an independent fan-run business and is not affiliated with Nintendo or The Pokémon Company.
        </p>
      </footer>
    </div>
  );
}
