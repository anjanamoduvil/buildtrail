"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sparkles, GitFork, MessageSquare, ArrowLeft, Heart, Share2, CheckCircle2, Code2 } from "lucide-react";
import Link from "next/link";
import { use, useEffect, useState } from "react";

const HARDCODED_MOCK = {
  id: "1",
  title: "Autonomous Line Follower",
  author: { name: "Marcus T.", avatar: "MT", role: "Student" },
  domain: "Robotics",
  tags: ["Arduino", "C++", "Hardware"],
  forks: 3,
  likes: 24,
  verified: true,
  milestones: [
    {
      id: "m1",
      date: "Oct 12, 2024",
      title: "Assembling the Chassis",
      content: "Today I put together the main body of the robot. I decided to use acrylic because it's lightweight. I ran into some issues with the motors not aligning properly, but using some spacers fixed it.",
      toolsUsed: ["Acrylic", "DC Motors", "Screwdriver"],
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80"
    },
    {
      id: "m2",
      date: "Oct 15, 2024",
      title: "Wiring the Sensors & Arduino",
      content: "Wired up the IR sensors to the bottom chassis. I wrote a simple script to test the analog reads from the sensors. Black tape gives me a value around 900, white surface gives around 100. Perfect for line detection!",
      toolsUsed: ["IR Sensors", "Arduino Uno", "Jumper Wires"],
      codeSnippet: `void setup() {
  Serial.begin(9600);
}
void loop() {
  int sensorValue = analogRead(A0);
  Serial.println(sensorValue);
  delay(100);
}`
    }
  ]
};

export default function ProjectDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [project, setProject] = useState<any>(null);
  const [hasLiked, setHasLiked] = useState(false);

  // New Milestone State
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    // Get active session
    const sessionStr = localStorage.getItem("buildtrail_session");
    if (sessionStr) {
      try {
        setCurrentUser(JSON.parse(sessionStr));
      } catch (e) {}
    }

    const id = resolvedParams.id;
    if (id === "1") {
      setProject(HARDCODED_MOCK);
    } else {
      // Try finding in local storage
      const savedProjects = JSON.parse(localStorage.getItem("buildtrail_projects") || "[]");
      const found = savedProjects.find((p: any) => p.id === id);
      setProject(found || HARDCODED_MOCK);
    }
  }, [resolvedParams.id]);

  const handleLike = () => {
    if (hasLiked || !project) return;
    
    const updatedProject = { ...project, likes: (project.likes || 0) + 1 };
    setProject(updatedProject);
    setHasLiked(true);

    // Persist to local storage if it's a user project
    if (project.id !== "1") {
      const savedProjects = JSON.parse(localStorage.getItem("buildtrail_projects") || "[]");
      const index = savedProjects.findIndex((p: any) => p.id === project.id);
      if (index !== -1) {
        savedProjects[index] = updatedProject;
        localStorage.setItem("buildtrail_projects", JSON.stringify(savedProjects));
      }
    }
  };

  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newContent) return;

    const newMilestone = {
      id: "m_" + Date.now(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      title: newTitle,
      content: newContent,
      toolsUsed: [],
    };

    const updatedProject = { 
      ...project, 
      milestones: [...project.milestones, newMilestone] 
    };

    setProject(updatedProject);
    setNewTitle("");
    setNewContent("");
    setIsAdding(false);

    // Persist to local storage
    const savedProjects = JSON.parse(localStorage.getItem("buildtrail_projects") || "[]");
    const index = savedProjects.findIndex((p: any) => p.id === project.id);
    if (index !== -1) {
      savedProjects[index] = updatedProject;
      localStorage.setItem("buildtrail_projects", JSON.stringify(savedProjects));
    }
  };

  if (!project) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 max-w-5xl mx-auto pb-12">
      
      {/* Navigation / Back */}
      <Link href="/">
        <Button variant="ghost" className="text-white/60 hover:text-white pl-0 mb-4 hover:bg-transparent">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Discovery
        </Button>
      </Link>

      {/* Project Header Card */}
      <div className="glass-panel rounded-[2rem] p-8 md:p-12 relative overflow-hidden">
        <div className="flex flex-col md:flex-row gap-8 justify-between items-start">
          
          <div className="space-y-6 flex-1">
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-primary/20 text-primary border-primary/30 rounded-full px-4 py-1">
                {project.domain}
              </Badge>
              {project.verified && (
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 rounded-full px-4 py-1 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified Build
                </Badge>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              {project.title}
            </h1>

            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12 border border-white/10">
                <AvatarFallback className="bg-primary/20 text-primary">{project.author.avatar}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-white font-medium">{project.author.name}</p>
                <p className="text-white/40 text-sm">{project.author.role}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {project.tags.map((tag: string) => (
                <Badge key={tag} variant="outline" className="rounded-full bg-black/20 border-white/5 text-white/60 font-normal">
                  {tag}
                </Badge>
              ))}
            </div>

            {project.description && (
              <p className="text-white/70 text-lg leading-relaxed pt-2">
                {project.description}
              </p>
            )}
          </div>

          <div className="flex md:flex-col gap-3 w-full md:w-auto">
            <Button className="btn-gradient rounded-full px-6 py-6 font-semibold w-full">
              <GitFork className="w-4 h-4 mr-2" /> Fork Project
            </Button>
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={handleLike}
                className={`flex-1 rounded-full border-white/10 h-12 transition-colors ${hasLiked ? "bg-pink-500/20 text-pink-500 border-pink-500/50" : "bg-black/40 hover:bg-white/10 hover:text-white"}`}
              >
                <Heart className={`w-4 h-4 mr-2 ${hasLiked ? "fill-pink-500" : ""}`} /> {project.likes}
              </Button>
              <Button variant="outline" className="flex-1 rounded-full bg-black/40 border-white/10 hover:bg-white/10 hover:text-white h-12">
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Build Journey Timeline */}
      <div className="pt-8">
        <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-primary" />
          The Build Journey
        </h2>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[1.125rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-white/10 before:to-transparent">
          {project.milestones.map((milestone, index) => (
            <div key={milestone.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-card shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-xl z-10">
                <div className="w-3 h-3 bg-primary rounded-full shadow-[0_0_10px_rgba(139,92,246,0.8)]"></div>
              </div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel rounded-[2xl] p-6 shadow-xl">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 gap-2">
                  <h3 className="font-bold text-xl text-white">{milestone.title}</h3>
                  <span className="text-xs font-medium text-white/40 uppercase tracking-wider bg-black/20 px-3 py-1 rounded-full border border-white/5 whitespace-nowrap">
                    {milestone.date}
                  </span>
                </div>
                
                <p className="text-white/70 leading-relaxed mb-6">
                  {milestone.content}
                </p>

                {milestone.image && (
                  <div className="mb-6 rounded-xl overflow-hidden border border-white/10">
                    <img src={milestone.image} alt={milestone.title} className="w-full h-auto" />
                  </div>
                )}

                {milestone.codeSnippet && (
                  <div className="mb-6 rounded-xl overflow-hidden border border-white/10 bg-[#0B0E14]">
                    <div className="px-4 py-2 bg-black/40 border-b border-white/5 flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-white/40" />
                      <span className="text-xs text-white/40 font-mono">snippet.cpp</span>
                    </div>
                    <pre className="p-4 text-sm text-emerald-400 font-mono overflow-x-auto">
                      <code>{milestone.codeSnippet}</code>
                    </pre>
                  </div>
                )}

                <div className="pt-4 border-t border-white/5">
                  <h4 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Tools & Materials</h4>
                  <div className="flex flex-wrap gap-2">
                    {milestone.toolsUsed.map(tool => (
                      <Badge key={tool} variant="outline" className="rounded-full bg-black/20 border-white/5 text-white/50 text-xs">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <Button variant="ghost" size="sm" className="text-white/40 hover:text-white rounded-full">
                    <MessageSquare className="w-4 h-4 mr-2" /> Discuss
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {/* Add New Milestone Form (Only show if author is the logged in user) */}
          {currentUser && project.author?.name === currentUser.name && (
            <div className="relative flex flex-col md:flex-row items-center justify-between md:justify-normal md:even:flex-row-reverse mt-12">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-card shrink-0 md:order-1 md:absolute md:left-1/2 md:-translate-x-1/2 shadow-xl z-10">
                <div className="w-3 h-3 bg-white/20 rounded-full"></div>
              </div>

              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] md:ml-auto border border-dashed border-white/20 rounded-[2xl] p-6 hover:bg-white/[0.02] transition-colors">
                {!isAdding ? (
                  <Button 
                    variant="ghost" 
                    className="w-full h-full text-white/40 hover:text-white py-8"
                    onClick={() => setIsAdding(true)}
                  >
                    + Add New Milestone
                  </Button>
                ) : (
                  <form onSubmit={handleAddMilestone} className="space-y-4 animate-in fade-in zoom-in-95 duration-200">
                    <input 
                      type="text" 
                      placeholder="Milestone Title..."
                      value={newTitle}
                      onChange={e => setNewTitle(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 outline-none focus:ring-2 focus:ring-primary/50 text-lg font-bold"
                      required
                    />
                    <textarea 
                      placeholder="What did you build/update?..."
                      value={newContent}
                      onChange={e => setNewContent(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 outline-none focus:ring-2 focus:ring-primary/50 resize-none h-32"
                      required
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="ghost" onClick={() => setIsAdding(false)} className="text-white/40 hover:text-white">Cancel</Button>
                      <Button type="submit" className="bg-primary text-white">Save Milestone</Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
