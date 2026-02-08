import React from 'react';
import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass-card mt-12 rounded-t-[3rem] text-white border-t border-white/20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Top Section: Branding and Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-orange-400">
              CULTURE HUB
            </h2>
            <p className="text-sm opacity-70 leading-relaxed">
              Preserving global heritage and understanding social norms through digital innovation. Join us in bridging the gap between tradition and the future.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <h3 className="font-bold text-cyan-400">Explore</h3>
              <ul className="text-sm space-y-2 opacity-80">
                <li><Link href="/" className="hover:text-white transition">Home</Link></li>
                <li><Link href="/about" className="hover:text-white transition">About</Link></li>
                <li><Link href="/info" className="hover:text-white transition">Info</Link></li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="font-bold text-pink-400">Support</h3>
              <ul className="text-sm space-y-2 opacity-80">
                <li><Link href="/suggestions" className="hover:text-white transition">Suggestions</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
                <li><Link href="/login" className="hover:text-white transition">Account</Link></li>
              </ul>
            </div>
          </div>

          {/* Social Presence Hub */}
          <div className="space-y-4">
            <h3 className="font-bold text-green-400 text-lg">Social Media Links</h3>
            <div className="flex flex-wrap gap-3">
              {/* WhatsApp */}
              <a href="#" className="p-3 bg-green-600 rounded-xl hover:scale-110 hover:-rotate-6 transition shadow-lg" title="WhatsApp">
                <span className="font-bold text-xs">WA</span>
              </a>
              {/* YouTube */}
              <a href="#" className="p-3 bg-red-600 rounded-xl hover:scale-110 hover:-rotate-6 transition shadow-lg" title="YouTube">
                <span className="font-bold text-xs">YT</span>
              </a>
              {/* Facebook */}
              <a href="#" className="p-3 bg-blue-700 rounded-xl hover:scale-110 hover:-rotate-6 transition shadow-lg" title="Facebook">
                <span className="font-bold text-xs">FB</span>
              </a>
              {/* GitHub */}
              <a href="#" className="p-3 bg-gray-900 rounded-xl hover:scale-110 hover:-rotate-6 transition shadow-lg border border-white/20" title="GitHub">
                <span className="font-bold text-xs">GH</span>
              </a>
              {/* Twitter (X) */}
              <a href="#" className="p-3 bg-sky-500 rounded-xl hover:scale-110 hover:-rotate-6 transition shadow-lg" title="Twitter">
                <span className="font-bold text-xs">TW</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs opacity-50">
            © {currentYear} Culture Hub Project. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-xs opacity-50 uppercase tracking-widest">
            <Link href="#" className="hover:opacity-100 transition">Privacy Policy</Link>
            <Link href="#" className="hover:opacity-100 transition">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;