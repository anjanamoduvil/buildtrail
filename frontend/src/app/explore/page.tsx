"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Flame, FolderGit2, CheckCircle2, CircleDashed, Filter } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Explore() {
  const [projects, setProjects] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "trending" | "my-logs">("all");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const sessionStr = localStorage.getItem("buildtrail_session");
    if (sessionStr) {
      setIsLoggedIn(true);
      try {
        setCurrentUser(JSON.parse(sessionStr));
      } catch(e) {}
    } else {
      setIsLoggedIn(localStorage.getItem("buildtrail_user") === "true");
    }

    // Load from local storage
    const saved = JSON.parse(localStorage.getItem("buildtrail_projects") || "[]");
    
    // Always include the hardcoded mock at the end
    const hardcoded = {
      id: "1",
      title: "Autonomous Line Follower",
      author: { name: "Marcus T.", avatar: "MT", role: "Student" },
      domain: "Robotics",
      likes: 24,
      milestones: [{}, {}, {}] 
    };

    const mock2 = {
      id: "2",
      title: "Smart Garden Irrigation",
      author: { name: "Sarah K.", avatar: "SK", role: "Student" },
      domain: "Hardware",
      likes: 12,
      milestones: [{}]
    };

    const mock3 = {
      id: "3",
      title: "React Native Chat App",
      author: { name: "David L.", avatar: "DL", role: "Student" },
      domain: "Software",
      likes: 45,
      milestones: [{}, {}, {}, {}, {}]
    };

    const allProjects = [...saved, mock2, hardcoded, mock3].map(p => ({
      ...p,
      likes: p.likes || Math.floor(Math.random() * 50) + 5
    }));

    setProjects(allProjects);
  }, []);

  let filteredProjects = projects.filter(p => 
    (p.title || "").toLowerCase().includes((searchQuery || "").toLowerCase()) || 
    (p.domain || "").toLowerCase().includes((searchQuery || "").toLowerCase())
  );

  if (filter === "my-logs") {
    filteredProjects = filteredProjects.filter(p => p.author?.name === (currentUser?.name || "You"));
  } else if (filter === "trending") {
    filteredProjects = [...filteredProjects].sort((a, b) => (b.likes || 0) - (a.likes || 0));
  }

  const getDomainColor = (domain: string) => {
    const lower = (domain || "").toLowerCase();
    if (lower.includes("soft") || lower.includes("react") || lower.includes("web")) return "text-blue-400 bg-blue-400/10";
    if (lower.includes("hard") || lower.includes("iot")) return "text-emerald-400 bg-emerald-400/10";
    if (lower.includes("robot")) return "text-purple-400 bg-purple-400/10";
    return "text-orange-400 bg-orange-400/10";
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 animate-in fade-in duration-500">
      <div className="flex items-center gap-2 mb-6">
        <h1 className="text-2xl font-bold text-white tracking-tight">Explore Projects</h1>
      </div>
      
      <div className="space-y-6">
        {/* Minimalist Top Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#0a0d14] border border-white/5 p-3 rounded-lg">
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setFilter("all")}
              className={`rounded-md px-4 ${filter === "all" ? "bg-white/10 text-white" : "text-white/40 hover:text-white"}`}
            >
              All Projects
            </Button>
            <Button 
              variant="ghost"
              size="sm"
              onClick={() => setFilter("my-logs")}
              className={`rounded-md px-4 ${filter === "my-logs" ? "bg-white/10 text-white" : "text-white/40 hover:text-white"}`}
            >
              <FolderGit2 className="w-3.5 h-3.5 mr-2" /> My Logs
            </Button>
            <Button 
              variant="ghost"
              size="sm"
              onClick={() => setFilter("trending")}
              className={`rounded-md px-4 ${filter === "trending" ? "bg-white/10 text-white" : "text-white/40 hover:text-white"}`}
            >
              <Flame className="w-3.5 h-3.5 mr-2" /> Trending
            </Button>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-md px-3 py-1.5 focus-within:border-primary/50 transition-colors">
              <Search className="w-4 h-4 text-white/40" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects..." 
                className="bg-transparent border-none outline-none text-sm text-white placeholder:text-white/30 w-full md:w-48 ml-2"
              />
            </div>
          </div>
        </div>

        {/* LeetCode-Style Data Table */}
        <div className="bg-[#0a0d14] border border-white/5 rounded-lg overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-white/40 text-xs uppercase tracking-wider bg-white/[0.02]">
                  <th className="py-4 px-4 font-medium w-16 text-center">Status</th>
                  <th className="py-4 px-4 font-medium">Title</th>
                  <th className="py-4 px-4 font-medium hidden sm:table-cell">Author</th>
                  <th className="py-4 px-4 font-medium text-center">Milestones</th>
                  <th className="py-4 px-4 font-medium">Domain</th>
                  <th className="py-4 px-4 font-medium text-right">Likes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {filteredProjects.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-white/30">
                      No projects found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredProjects.map((project, i) => {
                    const isCompleted = project.likes > 20; 
                    return (
                      <tr key={project.id || i} className="hover:bg-white/[0.03] transition-colors group">
                        <td className="py-4 px-4 text-center">
                          {isCompleted ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                          ) : (
                            <CircleDashed className="w-5 h-5 text-amber-500 mx-auto opacity-50" />
                          )}
                        </td>
                        <td className="py-4 px-4">
                          <Link href={`/project/${project.id}`} className="font-medium text-white/90 hover:text-primary transition-colors hover:underline">
                            {project.title}
                          </Link>
                        </td>
                        <td className="py-4 px-4 text-white/50 hidden sm:table-cell">
                          {project.author?.name}
                        </td>
                        <td className="py-4 px-4 text-center">
                          <Badge variant="outline" className="bg-white/5 border-none text-white/70 font-mono">
                            {project.milestones?.length || 1}
                          </Badge>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getDomainColor(project.domain)}`}>
                            {project.domain || "Other"}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right text-white/60 font-mono">
                          {project.likes}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
