"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Save, X, ImageIcon, Code2, Link as LinkIcon } from "lucide-react";

export default function NewBuildPage() {
  const router = useRouter();
  
  // Project Info
  const [title, setTitle] = useState("");
  const [domain, setDomain] = useState("");
  const [description, setDescription] = useState("");
  
  // First Milestone Info
  const [content, setContent] = useState("");
  const [codeSnippet, setCodeSnippet] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [showMedia, setShowMedia] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Get active user
    let currentUser = { name: "You", avatar: "ME", email: "you@example.com" };
    const sessionStr = localStorage.getItem("buildtrail_session");
    if (sessionStr) {
      try {
        currentUser = JSON.parse(sessionStr);
      } catch (e) {}
    }
    
    const newProject = {
      id: "mock_" + Date.now(),
      title,
      domain,
      description,
      author: { name: currentUser.name, avatar: currentUser.avatar || "ME", role: "Student", email: currentUser.email },
      tags: [domain, "React"],
      forks: 0,
      likes: 0,
      verified: false,
      milestones: [
        {
          id: "m_first",
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          title: "Initial Commit & Setup",
          content: content,
          toolsUsed: ["Next.js", "Tailwind"],
          codeSnippet: codeSnippet || null,
          image: mediaUrl || null,
        }
      ]
    };

    const existingProjects = JSON.parse(localStorage.getItem("buildtrail_projects") || "[]");
    localStorage.setItem("buildtrail_projects", JSON.stringify([newProject, ...existingProjects]));
    router.push(`/project/${newProject.id}`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700 max-w-4xl mx-auto">
      
      <div className="glass-panel rounded-[2rem] p-8 md:p-10 relative overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center">
              <Sparkles className="text-indigo-400 w-6 h-6" />
            </div>
            <h1 className="text-3xl font-bold text-white">Create New Build Log</h1>
          </div>
          <Button variant="ghost" size="icon" className="text-white/40 hover:text-white rounded-full" onClick={() => router.push('/')}>
            <X className="w-6 h-6" />
          </Button>
        </div>
        <p className="text-white/60">
          Document your process. Add milestones as you make progress, and share your journey with the community.
        </p>
      </div>

      <div className="glass-panel rounded-[2rem] p-8 md:p-10">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="text-sm font-semibold tracking-wider text-white/60 uppercase">Project Title</label>
              <Input 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Autonomous Line Follower Robot" 
                className="bg-black/20 border-white/10 text-white placeholder:text-white/30 h-14 rounded-2xl text-lg focus-visible:ring-primary/50"
                required
              />
            </div>
            <div className="space-y-4">
              <label className="text-sm font-semibold tracking-wider text-white/60 uppercase">Domain</label>
              <Input 
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="e.g., Robotics, Software, Hardware..." 
                className="bg-black/20 border-white/10 text-white placeholder:text-white/30 h-14 rounded-2xl text-lg focus-visible:ring-primary/50"
                required
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-semibold tracking-wider text-white/60 uppercase">Project Description</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this project about? Give a high-level overview..."
              className="w-full h-24 bg-black/20 border border-white/10 text-white placeholder:text-white/30 p-4 rounded-2xl resize-none outline-none text-base focus:ring-2 focus:ring-primary/50 transition-all"
              required
            />
          </div>

          <div className="border-t border-white/10 pt-8 space-y-6">
            <div className="flex justify-between items-center">
              <label className="text-sm font-semibold tracking-wider text-white/60 uppercase">Initial Milestone (What did you build today?)</label>
              <div className="flex gap-2">
                <Button 
                  type="button" 
                  variant={showMedia ? "secondary" : "ghost"} 
                  size="sm" 
                  onClick={() => setShowMedia(!showMedia)}
                  className={`text-white/60 hover:text-white rounded-xl ${showMedia ? 'bg-white/10 text-white' : 'bg-white/5'}`}>
                  <ImageIcon className="w-4 h-4 mr-2" /> Media
                </Button>
                <Button 
                  type="button" 
                  variant={showCode ? "secondary" : "ghost"} 
                  size="sm" 
                  onClick={() => setShowCode(!showCode)}
                  className={`text-white/60 hover:text-white rounded-xl ${showCode ? 'bg-white/10 text-white' : 'bg-white/5'}`}>
                  <Code2 className="w-4 h-4 mr-2" /> Code
                </Button>
              </div>
            </div>
            
            <div className="bg-black/20 border border-white/10 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary/50 transition-all">
              <textarea 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write about what you built, what tools you used, and what you learned..."
                className="w-full h-48 bg-transparent border-none text-white placeholder:text-white/30 p-6 resize-none outline-none text-lg"
                required
              />
            </div>

            {showMedia && (
              <div className="space-y-2 animate-in slide-in-from-top-4 duration-300">
                <label className="text-xs font-semibold tracking-wider text-white/40 uppercase">Image / Video URL</label>
                <div className="relative">
                  <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <Input 
                    value={mediaUrl}
                    onChange={(e) => setMediaUrl(e.target.value)}
                    placeholder="https://example.com/image.png (mock upload)" 
                    className="pl-12 bg-black/20 border-white/10 text-white h-12 rounded-xl focus-visible:ring-primary/50"
                  />
                </div>
              </div>
            )}

            {showCode && (
              <div className="space-y-2 animate-in slide-in-from-top-4 duration-300">
                <label className="text-xs font-semibold tracking-wider text-white/40 uppercase">Code Snippet</label>
                <textarea 
                  value={codeSnippet}
                  onChange={(e) => setCodeSnippet(e.target.value)}
                  placeholder="// Paste your core logic here..."
                  className="w-full h-40 bg-[#0B0E14] border border-white/10 text-emerald-400 font-mono placeholder:text-white/20 p-4 rounded-xl resize-none outline-none text-sm focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
            )}

          </div>

          <div className="flex justify-end pt-4">
            <Button type="submit" className="btn-gradient rounded-full px-8 py-6 text-base font-semibold shadow-lg">
              <Save className="w-4 h-4 mr-2" /> Publish Project
            </Button>
          </div>

        </form>
      </div>
      
    </div>
  );
}
