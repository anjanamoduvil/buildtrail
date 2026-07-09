"use client";

import { Trophy, ArrowLeft, Heart, GitFork, Medal, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";

export default function LeaderboardPage() {
  const [leaders, setLeaders] = useState<any[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("buildtrail_projects") || "[]");
    
    // Default hardcoded project
    const hardcoded = {
      id: "1",
      title: "Autonomous Line Follower",
      author: { name: "Marcus T.", avatar: "MT", role: "Student" },
      domain: "Robotics",
      likes: 24,
      forks: 3,
    };

    // Assign random likes to user-created mocks if they don't have any
    const all = [...saved, hardcoded].map(p => ({
      ...p,
      likes: p.likes || Math.floor(Math.random() * 50) + 5,
      forks: p.forks || Math.floor(Math.random() * 10)
    }));

    // Sort by likes descending
    all.sort((a, b) => b.likes - a.likes);
    setLeaders(all);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 max-w-4xl mx-auto pb-12">
      
      <div className="flex flex-col items-center justify-center pt-8 mb-12">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(234,179,8,0.2)]">
          <Trophy className="text-yellow-500 w-10 h-10" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center tracking-tight mb-4">Global Leaderboard</h1>
        <p className="text-white/60 text-center max-w-lg text-lg">
          The most hyped student builds this week.
        </p>
      </div>
      
      <div className="space-y-4 relative">
        {leaders.map((project, index) => {
          let rankColor = "text-white/40";
          let rankBg = "bg-black/20";
          if (index === 0) { rankColor = "text-yellow-400"; rankBg = "bg-yellow-500/10 border-yellow-500/30"; }
          else if (index === 1) { rankColor = "text-slate-300"; rankBg = "bg-slate-400/10 border-slate-400/30"; }
          else if (index === 2) { rankColor = "text-amber-600"; rankBg = "bg-amber-700/10 border-amber-700/30"; }

          return (
            <Link href={`/project/${project.id}`} key={project.id}>
              <div className="glass-panel rounded-2xl p-4 md:p-6 flex items-center justify-between cursor-pointer hover:bg-white/[0.04] transition-all group mb-4 border border-white/5 hover:border-white/10">
                <div className="flex items-center gap-6">
                  
                  {/* Rank Badge */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border font-bold text-xl ${rankBg} ${rankColor}`}>
                    #{index + 1}
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{project.title}</h4>
                    <p className="text-sm text-white/50 mt-1">
                      by <span className="text-white/80 font-medium">{project.author?.name}</span> • {project.domain}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex gap-4">
                    <Badge variant="outline" className="bg-black/40 border-white/10 text-white/80 py-1.5 px-3 rounded-full text-sm font-medium">
                      <Heart className="w-4 h-4 mr-2 text-pink-500" /> {project.likes}
                    </Badge>
                    <Badge variant="outline" className="hidden sm:flex bg-black/40 border-white/10 text-white/80 py-1.5 px-3 rounded-full text-sm font-medium">
                      <GitFork className="w-4 h-4 mr-2 text-blue-400" /> {project.forks}
                    </Badge>
                  </div>
                  <ArrowRight className="w-5 h-5 text-white/20 group-hover:text-white transition-colors hidden sm:block" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

    </div>
  );
}
