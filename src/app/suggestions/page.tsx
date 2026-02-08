import React from 'react';

const SuggestionsPage = () => {
  return (
    <main className="animated-bg min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Page Header */}
        <section className="glass-card p-10 rounded-[2.5rem] text-center text-white">
          <h1 className="text-4xl md:text-6xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-rose-400">
            Shape Our Culture
          </h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto leading-relaxed">
            Do you have an idea to improve our community norms? Or a value we missed? 
            Your suggestions help keep this heritage alive.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Suggestion Form - Spans 2 columns on large screens */}
          <section className="lg:col-span-2 glass-card p-8 md:p-12 rounded-[2rem] text-white">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="p-2 bg-rose-500 rounded-lg shadow-lg">💡</span>
              Submit Your Idea
            </h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium opacity-80">Suggestion Title</label>
                  <input 
                    type="text" 
                    placeholder="e.g., Digital Etiquette Section"
                    className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/20 outline-none transition"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium opacity-80">Category</label>
                  <select className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 focus:border-rose-400 outline-none transition appearance-none cursor-pointer">
                    <option className="bg-slate-800">Traditional Values</option>
                    <option className="bg-slate-800">Social Norms</option>
                    <option className="bg-slate-800">Website Design</option>
                    <option className="bg-slate-800">Global Heritage</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium opacity-80">Describe your suggestion in detail</label>
                <textarea 
                  rows={6}
                  placeholder="Tell us more about your vision..."
                  className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 focus:border-rose-400 outline-none transition"
                ></textarea>
              </div>

              <button className="group relative w-full md:w-auto px-12 py-4 bg-rose-500 rounded-2xl font-black uppercase tracking-widest hover:bg-rose-600 transition-all duration-300 shadow-xl overflow-hidden">
                <span className="relative z-10">Submit Suggestion</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
            </form>
          </section>

          {/* Guidelines Sidebar */}
          <aside className="space-y-6">
            <div className="glass-card p-8 rounded-[2rem] text-white border-l-4 border-yellow-400">
              <h3 className="text-xl font-bold mb-4">Submission Guide</h3>
              <ul className="space-y-4 text-sm opacity-80">
                <li className="flex gap-2">🔹 <span>Be respectful and constructive.</span></li>
                <li className="flex gap-2">🔹 <span>Check if your idea already exists in our Info page.</span></li>
                <li className="flex gap-2">🔹 <span>Focus on shared human values.</span></li>
              </ul>
            </div>

            {/* Poly-featured Image Box */}
            <div className="glass-card overflow-hidden rounded-[2rem] border border-white/20">
              <img 
                src="/n2.jpeg" 
                alt="Community Collaboration" 
                className="w-full h-48 object-cover opacity-80 hover:scale-110 transition duration-700"
              />
              <div className="p-6 text-white text-center">
                <p className="text-xs italic">"Unity is the soul of culture."</p>
              </div>
            </div>
          </aside>
        </div>

      </div>
    </main>
  );
};

export default SuggestionsPage;