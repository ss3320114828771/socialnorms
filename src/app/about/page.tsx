import React from 'react';

const AboutPage = () => {
  return (
    <main className="animated-bg min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header Section */}
        <section className="glass-card p-8 md:p-12 rounded-[2rem] text-white text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-white">
            Cultural Values & Social Norms
          </h1>
          <p className="text-lg md:text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
            Understanding the invisible threads that weave the fabric of human society.
          </p>
        </section>

        {/* Multi-Colored Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Box 1: Social Norms - Blue Theme */}
          <div className="glass-card p-8 rounded-3xl border-t-4 border-blue-400">
            <h2 className="text-2xl font-bold text-blue-300 mb-4">What are Social Norms?</h2>
            <p className="text-gray-100 leading-relaxed">
              Social norms are the unwritten rules of beliefs, attitudes, and behaviors that are considered acceptable in a particular social group or culture. They provide us with an expected idea of how to behave, helping us to navigate complex social interactions without friction.
            </p>
          </div>

          {/* Box 2: Cultural Values - Gold Theme */}
          <div className="glass-card p-8 rounded-3xl border-t-4 border-yellow-400">
            <h2 className="text-2xl font-bold text-yellow-300 mb-4">Core Cultural Values</h2>
            <p className="text-gray-100 leading-relaxed">
              Values are the deeply held principles that guide our choices. From collective responsibility in Eastern cultures to individual liberty in Western societies, these values define the "soul" of a community and are passed down through generations.
            </p>
          </div>
        </div>

        {/* Explanatory Note Section */}
        <section className="glass-card p-8 md:p-12 rounded-[2rem] text-white">
          <h3 className="text-3xl font-bold mb-6 text-center">The Explanatory Note</h3>
          <div className="space-y-6 opacity-90 text-lg leading-relaxed">
            <p>
              Culture is not just about traditional dress or food; it is a complex system of **symbolic communication**. It includes our language, our rituals, and our collective memory. When we talk about "Social Norms," we are talking about the **enforcement** of culture in daily life.
            </p>
            
            <blockquote className="border-l-4 border-pink-500 pl-6 italic text-xl">
              "A nation's culture resides in the hearts and in the soul of its people." 
              <span className="block text-sm mt-2 not-italic font-bold">— Mahatma Gandhi</span>
            </blockquote>

            <p>
              In today's globalized world, norms are shifting. Digital culture has introduced new norms—how we speak on social media, how we value privacy, and how we consume information. Our mission is to bridge the gap between traditional heritage and modern evolution.
            </p>
          </div>
        </section>

        {/* Image Showcase Section */}
        <section className="glass-card p-6 rounded-3xl">
          <h3 className="text-white text-center text-xl font-bold mb-6">Visual Heritage</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="relative h-64 overflow-hidden rounded-xl border-2 border-white/20">
              <img 
                src="/n1.jpeg" 
                alt="Tradition" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="relative h-64 overflow-hidden rounded-xl border-2 border-white/20">
              <img 
                src="/n2.jpeg" 
                alt="Community" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="relative h-64 overflow-hidden rounded-xl border-2 border-white/20">
              <img 
                src="/ne.jpeg" 
                alt="Evolution" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </section>

      </div>
    </main>
  );
};

export default AboutPage;