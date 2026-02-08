import React from 'react';

const InfoPage = () => {
  return (
    <main className="animated-bg min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Main Title Section */}
        <div className="text-center text-white glass-card p-10 rounded-[3rem]">
          <h1 className="text-4xl md:text-6xl font-black mb-4">Information Center</h1>
          <p className="text-pink-200 font-medium tracking-widest uppercase text-sm">Guidelines • Ethics • Global Norms</p>
        </div>

        {/* 3-Column Advanced Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 - Red/Pink Accent */}
          <div className="glass-card p-8 rounded-3xl border-b-8 border-pink-500 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 bg-pink-500 rounded-full mb-6 flex items-center justify-center text-2xl">🌍</div>
            <h3 className="text-white text-xl font-bold mb-4">Global Protocol</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              Learn the standard protocols for international cultural exchange, including greeting rituals, gift-giving etiquette, and formal social hierarchies.
            </p>
          </div>

          {/* Card 2 - Purple Accent */}
          <div className="glass-card p-8 rounded-3xl border-b-8 border-purple-500 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 bg-purple-500 rounded-full mb-6 flex items-center justify-center text-2xl">⚖️</div>
            <h3 className="text-white text-xl font-bold mb-4">Ethics & Values</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              An in-depth look at how ethical frameworks vary across borders—balancing individual rights with collective community responsibilities.
            </p>
          </div>

          {/* Card 3 - Cyan Accent */}
          <div className="glass-card p-8 rounded-3xl border-b-8 border-cyan-500 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 bg-cyan-500 rounded-full mb-6 flex items-center justify-center text-2xl">📱</div>
            <h3 className="text-white text-xl font-bold mb-4">Digital Norms</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              How the internet creates its own culture. Explore "Netiquette" and how social media platforms have redefined modern human interaction.
            </p>
          </div>
        </div>

        {/* Detailed Explanatory Note Section */}
        <section className="glass-card p-8 md:p-12 rounded-[2.5rem] text-white">
          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="md:w-1/2">
              <img 
                src="/ne.jpeg" 
                alt="Cultural Evolution" 
                className="rounded-2xl shadow-2xl border-4 border-white/10"
              />
            </div>
            <div className="md:w-1/2 space-y-6">
              <h2 className="text-3xl font-bold text-yellow-400">Deep Dive: The Evolution of Norms</h2>
              <p className="opacity-90 leading-relaxed text-lg">
                Norms are the "grammar" of social interaction. Just as language changes over time, so do the ways we treat one another. 
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✔</span>
                  <span><strong>Implicit Norms:</strong> Learned through observation (e.g., how close to stand to someone).</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✔</span>
                  <span><strong>Explicit Norms:</strong> Stated rules or laws (e.g., cultural taboos or legal codes).</span>
                </li>
              </ul>
              <div className="p-4 bg-white/5 rounded-xl border-l-4 border-orange-500 italic">
                Note: Respecting a culture’s norms does not mean agreeing with every value; it means acknowledging the dignity of the people who hold them.
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
};

export default InfoPage;