import React from 'react';

const socialMedia = [
  {
    name: 'YouTube',
    url: 'https://youtube.com',
    color: 'from-red-600 to-red-800',
    icon: '▶',
    hover: 'shadow-red-500/50'
  },
  {
    name: 'WhatsApp',
    url: 'https://whatsapp.com',
    color: 'from-green-500 to-emerald-700',
    icon: '💬',
    hover: 'shadow-green-500/50'
  },
  {
    name: 'Facebook',
    url: 'https://facebook.com',
    color: 'from-blue-600 to-indigo-800',
    icon: 'f',
    hover: 'shadow-blue-500/50'
  },
  {
    name: 'GitHub',
    url: 'https://github.com',
    color: 'from-gray-700 to-black',
    icon: 'G',
    hover: 'shadow-gray-500/50'
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com',
    color: 'from-sky-400 to-blue-500',
    icon: '𝕏',
    hover: 'shadow-sky-400/50'
  }
];

const SocialButtons = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 py-6">
      {socialMedia.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`
            group relative overflow-hidden flex flex-col items-center justify-center 
            p-4 rounded-2xl glass-card border border-white/20
            transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${social.hover}
          `}
        >
          {/* Background Gradient Layer (Visible on Hover) */}
          <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-br ${social.color} transition-opacity duration-300`} />
          
          {/* Icon/Symbol */}
          <span className={`
            text-2xl mb-2 flex items-center justify-center w-12 h-12 rounded-xl 
            bg-gradient-to-br ${social.color} text-white shadow-lg 
            group-hover:scale-110 transition-transform duration-300
          `}>
            {social.icon}
          </span>

          {/* Label */}
          <span className="text-white text-xs font-black uppercase tracking-widest opacity-80 group-hover:opacity-100">
            {social.name}
          </span>
          
          {/* Subtle Shine Effect */}
          <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-white/20 skew-x-[-25deg] group-hover:left-[150%] transition-all duration-700 ease-in-out" />
        </a>
      ))}
    </div>
  );
};

export default SocialButtons;