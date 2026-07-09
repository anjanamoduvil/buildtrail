"use client";

import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Code2, Rocket, Globe } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function LandingPage() {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex flex-col justify-center relative overflow-hidden -mt-14 pt-14">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-50 animate-pulse"></div>
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/20 blur-[100px] rounded-full pointer-events-none opacity-40"></div>
      
      {/* Hero Section (Two Column Layout) */}
      <div className="max-w-7xl mx-auto px-4 w-full z-10 grid grid-cols-1 lg:grid-cols-5 gap-8 xl:gap-12 items-center">
        
        {/* Left Content Column */}
        <div className="lg:col-span-2 animate-in slide-in-from-left-8 fade-in duration-1000 flex flex-col items-start text-left pt-12 lg:pt-0 relative z-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm font-medium mb-8 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>The professional network for builders</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/40 tracking-tight mb-8 leading-tight">
            BuildTrail
          </h1>
          
          <p className="text-lg md:text-xl text-white/50 max-w-lg font-medium mb-12 leading-relaxed">
            Document your engineering journey, share milestones, and connect with a network of ambitious developers.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link href="/login" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto h-14 px-8 text-base font-bold bg-white text-black hover:bg-white/90 rounded-full shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all hover:scale-105">
                Sign In to Start Building
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/explore" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto h-14 px-8 text-base font-bold rounded-full border-white/10 bg-white/5 hover:bg-white/10 text-white transition-all backdrop-blur-md">
                Explore Projects
              </Button>
            </Link>
          </div>
        </div>

        {/* Right Image Column */}
        <div className="lg:col-span-3 animate-in slide-in-from-right-8 fade-in duration-1000 delay-300 relative flex justify-center lg:justify-end">
          <div 
            className="relative w-full aspect-square lg:h-[700px] lg:w-full lg:aspect-auto transform translate-x-4 xl:translate-x-12"
            style={{ WebkitMaskImage: 'radial-gradient(ellipse at center, black 65%, transparent 95%)', maskImage: 'radial-gradient(ellipse at center, black 65%, transparent 95%)' }}
          >
            {/* The custom hero image */}
            <Image 
              src="/hero.png" 
              alt="BuildTrail Hero Interface" 
              width={1200} 
              height={1200} 
              className="object-contain w-full h-full mix-blend-screen opacity-100"
              priority
            />
          </div>
        </div>

      </div>

      {/* Feature Pills */}
      <div className="absolute bottom-12 left-0 w-full flex justify-center gap-8 px-4 opacity-70 animate-in fade-in duration-1000 delay-700 hidden md:flex">
        <div className="flex items-center gap-2 text-sm font-medium text-white/60">
          <Code2 className="w-4 h-4 text-primary" /> Share Code
        </div>
        <div className="w-1 h-1 rounded-full bg-white/20"></div>
        <div className="flex items-center gap-2 text-sm font-medium text-white/60">
          <Rocket className="w-4 h-4 text-emerald-400" /> Log Milestones
        </div>
        <div className="w-1 h-1 rounded-full bg-white/20"></div>
        <div className="flex items-center gap-2 text-sm font-medium text-white/60">
          <Globe className="w-4 h-4 text-blue-400" /> Professional Network
        </div>
      </div>
    </div>
  );
}
