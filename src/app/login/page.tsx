import React from 'react';
import Link from 'next/link';

const LoginPage = () => {
  return (
    <main className="animated-bg min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        
        {/* Animated Login Card */}
        <div className="glass-card p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-white/30 text-white">
          
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black mb-2 tracking-tight">Welcome Back</h1>
            <p className="text-sm text-yellow-200 uppercase tracking-widest font-bold">
              Access CultureHub Portal
            </p>
          </div>

          {/* Form */}
          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold ml-1">Email Address</label>
              <input 
                type="email" 
                placeholder="email@culture.com"
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 focus:border-cyan-400 focus:bg-white/20 outline-none transition-all duration-300 placeholder:text-white/40"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold ml-1">Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 focus:border-pink-400 focus:bg-white/20 outline-none transition-all duration-300 placeholder:text-white/40"
                required
              />
            </div>

            <div className="flex justify-between items-center text-xs px-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="accent-yellow-400" />
                <span className="group-hover:text-yellow-400 transition">Remember me</span>
              </label>
              <Link href="#" className="hover:text-cyan-400 transition underline underline-offset-4">
                Forgot Password?
              </Link>
            </div>

            {/* Stunning Multi-colored Button */}
            <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 font-black text-white uppercase tracking-wider shadow-xl hover:brightness-110 hover:scale-[1.02] active:scale-95 transition-all duration-200">
              Sign In
            </button>
          </form>

          {/* Social Login Options */}
          <div className="mt-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] bg-white/20 flex-grow"></div>
              <span className="text-xs opacity-60">OR CONTINUE WITH</span>
              <div className="h-[1px] bg-white/20 flex-grow"></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/20 transition font-medium text-sm">
                <span>GitHub</span>
              </button>
              <button className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/20 transition font-medium text-sm">
                <span>Facebook</span>
              </button>
            </div>
          </div>

          <p className="text-center mt-8 text-sm opacity-80">
            Don't have an account?{' '}
            <Link href="#" className="text-yellow-300 font-bold hover:underline">
              Register Now
            </Link>
          </p>
        </div>

        {/* Home Link */}
        <div className="text-center mt-6">
          <Link href="/" className="text-white/60 hover:text-white text-sm transition">
            ← Back to Home Page
          </Link>
        </div>
      </div>
    </main>
  );
};

export default LoginPage;