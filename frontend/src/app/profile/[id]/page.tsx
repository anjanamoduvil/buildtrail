"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UserPlus, UserCheck, Clock, MapPin, Link as LinkIcon, Calendar, Trophy, Globe } from "lucide-react";
import { use, Suspense } from "react";

export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [connections, setConnections] = useState<any[]>([]);
  
  // Hardcoded mock builders to match network page
  const allBuilders = [
    { id: "1", name: "Alex K.", role: "Hardware Engineering", avatar: "AK", streak: 14, likes: 342, tags: ["Hardware", "IoT"], location: "San Francisco, CA", joinDate: "March 2023", bio: "Hardware enthusiast building the future of IoT and embedded systems." },
    { id: "2", name: "Sarah K.", role: "IoT Specialist", avatar: "SK", streak: 5, likes: 112, tags: ["C++", "Sensors"], location: "Austin, TX", joinDate: "July 2024", bio: "Focusing on smart city infrastructure and mesh networks." },
    { id: "3", name: "Marcus T.", role: "Robotics", avatar: "MT", streak: 21, likes: 589, tags: ["Python", "ROS"], location: "Boston, MA", joinDate: "January 2022", bio: "Building autonomous systems and line-following robots." },
    { id: "4", name: "David L.", role: "Software Developer", avatar: "DL", streak: 3, likes: 45, tags: ["React", "Node"], location: "Remote", joinDate: "September 2025", bio: "Full-stack developer focused on creating beautiful UIs." },
  ];

  const profile = allBuilders.find(b => b.id === resolvedParams.id);

  useEffect(() => {
    const sessionStr = localStorage.getItem("buildtrail_session");
    if (sessionStr) {
      try {
        setCurrentUser(JSON.parse(sessionStr));
      } catch (e) {}
    }
    
    const savedConns = JSON.parse(localStorage.getItem("buildtrail_connections") || "[]");
    setConnections(savedConns);
  }, []);

  const saveConnections = (newConns: any[]) => {
    setConnections(newConns);
    localStorage.setItem("buildtrail_connections", JSON.stringify(newConns));
  };

  const handleConnect = () => {
    if (!currentUser) return alert("Please Sign In to connect!");
    if (!profile) return;
    
    const newConn = { id: Date.now().toString(), from: currentUser.name, to: profile.name, status: "pending" };
    saveConnections([...connections, newConn]);
  };

  const handleAccept = (connId: string) => {
    const updated = connections.map(c => c.id === connId ? { ...c, status: "accepted" } : c);
    saveConnections(updated);
  };

  if (!profile) {
    return <div className="p-20 text-center text-white">Profile not found.</div>;
  }

  const existingConn = connections.find(c => 
    currentUser && (
      (c.from === currentUser.name && c.to === profile.name) || 
      (c.to === currentUser.name && c.from === profile.name)
    )
  );

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 animate-in fade-in duration-500">
      
      {/* Profile Header Card */}
      <div className="bg-[#0a0d14] border border-white/5 rounded-2xl overflow-hidden mb-8 relative">
        {/* Banner */}
        <div className="h-32 bg-gradient-to-r from-primary/40 via-purple-500/40 to-blue-500/40 relative">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>
        </div>
        
        {/* Profile Info */}
        <div className="px-8 pb-8 relative">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end -mt-12 sm:-mt-16 mb-4">
            
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#0a0d14] p-2 flex-shrink-0 z-10 border-2 border-[#0a0d14]">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white text-3xl sm:text-4xl shadow-xl">
                {profile.avatar}
              </div>
            </div>

            <div className="mt-4 sm:mt-0 flex gap-3 w-full sm:w-auto">
              {(!currentUser || currentUser.name !== profile.name) && (
                <>
                  {!existingConn && (
                    <Button onClick={handleConnect} className="bg-[#0a66c2] text-white hover:bg-[#004182] w-full sm:w-auto">
                      <UserPlus className="w-4 h-4 mr-2" /> Connect
                    </Button>
                  )}
                  {existingConn?.status === "pending" && existingConn.from === currentUser.name && (
                    <Button disabled variant="outline" className="bg-transparent border-white/10 text-white/50 w-full sm:w-auto">
                      <Clock className="w-4 h-4 mr-2" /> Pending
                    </Button>
                  )}
                  {existingConn?.status === "pending" && existingConn.to === currentUser.name && (
                    <Button onClick={() => handleAccept(existingConn.id)} className="bg-emerald-600 text-white hover:bg-emerald-700 w-full sm:w-auto">
                      Accept Request
                    </Button>
                  )}
                  {existingConn?.status === "accepted" && (
                    <Button variant="outline" className="bg-transparent border-primary/30 text-primary hover:bg-primary/10 w-full sm:w-auto">
                      <UserCheck className="w-4 h-4 mr-2" /> Connected
                    </Button>
                  )}
                </>
              )}
            </div>
          </div>

          <h1 className="text-3xl font-bold text-white mb-1">{profile.name}</h1>
          <p className="text-white/70 text-lg mb-4">{profile.role}</p>
          <p className="text-white/50 max-w-2xl mb-6">{profile.bio}</p>

          <div className="flex flex-wrap gap-4 text-sm text-white/40 mb-6">
            <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {profile.location}</div>
            <div className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Joined {profile.joinDate}</div>
            <div className="flex items-center gap-1.5 text-primary hover:underline cursor-pointer"><Globe className="w-4 h-4" /> website.com/{profile.avatar.toLowerCase()}</div>
          </div>

          <div className="flex gap-2">
            {profile.tags.map(tag => (
              <Badge key={tag} variant="outline" className="bg-white/5 border-white/10 text-white/60">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-[#0a0d14] border border-white/5 rounded-xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-500">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <p className="text-white/40 text-sm uppercase tracking-wider font-semibold">Streak</p>
            <p className="text-2xl font-bold text-white">{profile.streak} Days</p>
          </div>
        </div>
        <div className="bg-[#0a0d14] border border-white/5 rounded-xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-500">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </div>
          <div>
            <p className="text-white/40 text-sm uppercase tracking-wider font-semibold">Total Likes</p>
            <p className="text-2xl font-bold text-white">{profile.likes}</p>
          </div>
        </div>
        <div className="bg-[#0a0d14] border border-white/5 rounded-xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-500">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>
          </div>
          <div>
            <p className="text-white/40 text-sm uppercase tracking-wider font-semibold">Projects</p>
            <p className="text-2xl font-bold text-white">3</p>
          </div>
        </div>
      </div>

    </div>
  );
}
