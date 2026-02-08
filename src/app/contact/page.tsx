import React from 'react';
import SocialButtons from '@/components/SocialButtons';

const ContactPage = () => {
  return (
    <main className="animated-bg min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Section */}
        <section className="glass-card p-10 rounded-[2.5rem] text-center text-white">
          <h1 className="text-4xl md:text-6xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-green-300 to-blue-300">
            Get In Touch
          </h1>
          <p className="text-lg opacity-80">Have questions about cultural norms or want to collaborate? Reach out below.</p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Contact Form Section */}
          <section className="glass-card p-8 rounded-3xl text-white">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-yellow-400 rounded-full"></span>
              Send a Message
            </h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full p-4 rounded-xl bg-white/10 border border-white/20 focus:border-yellow-400 outline-none transition"
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full p-4 rounded-xl bg-white/10 border border-white/20 focus:border-yellow-400 outline-none transition"
                />
              </div>
              <input 
                type="text" 
                placeholder="Subject" 
                className="w-full p-4 rounded-xl bg-white/10 border border-white/20 focus:border-yellow-400 outline-none transition"
              />
              <textarea 
                placeholder="How can we help you?" 
                rows={5} 
                className="w-full p-4 rounded-xl bg-white/10 border border-white/20 focus:border-yellow-400 outline-none transition"
              ></textarea>
              <button className="w-full py-4 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition">
                Send Message
              </button>
            </form>
          </section>

          {/* Directions & Location Section */}
          <section className="glass-card p-8 rounded-3xl text-white flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="w-2 h-8 bg-pink-500 rounded-full"></span>
                Find Our Office
              </h2>
              <div className="space-y-4 mb-6">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <p className="font-bold text-pink-400">Main Headquarters</p>
                  <p className="opacity-80 text-sm">123 Heritage Lane, Culture District, World 5678</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <p className="font-bold text-blue-400">Contact Directions</p>
                  <p className="opacity-80 text-sm">Take the North Metro to Cultural Plaza Station. Walk 2 minutes East.</p>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder / Embed */}
            <div className="w-full h-64 rounded-2xl overflow-hidden border-2 border-white/20 grayscale hover:grayscale-0 transition duration-500">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.5658!2d74.346!3d31.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDMxJzEyLjAiTiA3NMKwMjAnNDUuNiJF!5e0!3m2!1sen!2s!4v1620000000000" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
              ></iframe>
            </div>
          </section>
        </div>

        {/* Social Connect Section */}
        <section className="glass-card p-8 rounded-[2rem] text-center">
          <h3 className="text-white text-xl font-semibold mb-6">Connect with our Community</h3>
          <SocialButtons />
        </section>

      </div>
    </main>
  );
};

export default ContactPage;