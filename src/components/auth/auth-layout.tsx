import React from "react"

interface AuthLayoutProps {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full flex bg-[#0A0A0F] text-white">
      {/* Left Side: Form Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 lg:px-24">
        <div className="w-full max-w-[400px] space-y-8 animate-in fade-in duration-500">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-[#5C6EFF] rounded-xl flex items-center justify-center">
              <span className="text-xl font-bold">W</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">WEBZY</span>
          </div>
          
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
            {children}
          </div>
          
          <div className="text-center text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} WEBZY Inc. All rights reserved.
          </div>
        </div>
      </div>

      {/* Right Side: Decorative */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] to-[#0A0A0F] border-l border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(92,110,255,0.1),transparent)]" />
        
        {/* Floating shapes */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#5C6EFF]/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#5C6EFF]/10 rounded-full blur-[120px] animate-pulse delay-1000" />
        
        <div className="relative z-10 flex flex-col items-center justify-center w-full px-12 text-center">
          <div className="max-w-md space-y-6">
            <h2 className="text-4xl font-bold leading-tight">
              Build your dream store in seconds.
            </h2>
            <p className="text-xl text-zinc-400">
              Join 10,000+ creators building the future of e-commerce with WEBZY.
            </p>
            
            <div className="pt-12">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl text-left">
                <p className="text-lg italic text-zinc-300 mb-4">
                  "WEBZY has completely transformed how we manage our online presence. The speed and ease of use are unmatched."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#5C6EFF] to-purple-500" />
                  <div>
                    <div className="font-semibold text-white">Sarah Jenkins</div>
                    <div className="text-sm text-zinc-500">CEO at Bloom Digital</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Abstract Mockup Elements */}
        <div className="absolute -bottom-24 -right-24 w-[500px] h-[400px] bg-white/5 border border-white/10 rounded-3xl transform rotate-6 backdrop-blur-sm" />
        <div className="absolute -bottom-12 -right-12 w-[500px] h-[400px] bg-white/5 border border-white/10 rounded-3xl transform rotate-3 backdrop-blur-sm" />
      </div>
    </div>
  )
}
