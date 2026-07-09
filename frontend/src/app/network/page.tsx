"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UserPlus, UserCheck, Search, Users, Clock } from "lucide-react";
import Link from "next/link";

export default function NetworkPage() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"discover" | "pending" | "connections">("discover");
  const [searchQuery, setSearchQuery] = useState("");
  const [connections, setConnections] = useState<any[]>([]);

  // Mock list of all builders
  const allBuilders = [
    { id: "1", name: "Alex K.", role: "Hardware Engineering", avatar: "AK", streak: 14, likes: 342, tags: ["Hardware", "IoT"] },
    { id: "2", name: "Sarah K.", role: "IoT Specialist", avatar: "SK", streak: 5, likes: 112, tags: ["C++", "Sensors"] },
    { id: "3", name: "Marcus T.", role: "Robotics", avatar: "MT", streak: 21, likes: 589, tags: ["Python", "ROS"] },
    { id: "4", name: "David L.", role: "Software Developer", avatar: "DL", streak: 3, likes: 45, tags: ["React", "Node"] },
  ];

  useEffect(() => {
    const sessionStr = localStorage.getItem("buildtrail_session");
    if (sessionStr) {
      try {
        setCurrentUser(JSON.parse(sessionStr));
      } catch (e) {}
    }
    
    // Load connections
    const savedConns = JSON.parse(localStorage.getItem("buildtrail_connections") || "[]");
    setConnections(savedConns);
  }, []);

  const saveConnections = (newConns: any[]) => {
    setConnections(newConns);
    localStorage.setItem("buildtrail_connections", JSON.stringify(newConns));
  };

  const handleConnect = (builderName: string) => {
    if (!currentUser) return alert("Please Sign In to connect!");
    
    const newConn = { id: Date.now().toString(), from: currentUser.name, to: builderName, status: "pending" };
    saveConnections([...connections, newConn]);
  };

  const handleAccept = (connId: string) => {
    const updated = connections.map(c => c.id === connId ? { ...c, status: "accepted" } : c);
    saveConnections(updated);
  };

  const handleDecline = (connId: string) => {
    const updated = connections.filter(c => c.id !== connId);
    saveConnections(updated);
  };

  if (!currentUser) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center animate-in fade-in">
        <h1 className="text-3xl font-bold text-white mb-4">Professional Network</h1>
        <p className="text-white/50 mb-8">You must be signed in to view and connect with other builders.</p>
        <Button className="bg-white text-black hover:bg-white/90" onClick={() => window.location.href = "/login"}>Sign In</Button>
      </div>
    );
  }

  // Filter builders
  const filteredBuilders = allBuilders.filter(b => 
    b.name !== currentUser.name && 
    (b.name.toLowerCase().includes(searchQuery.toLowerCase()) || b.role.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Derived state
  const myPendingRequests = connections.filter(c => c.to === currentUser.name && c.status === "pending");
  const myConnections = connections.filter(c => 
    c.status === "accepted" && (c.from === currentUser.name || c.to === currentUser.name)
  );

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 animate-in fade-in duration-500">
      
      <div className="flex items-center gap-3 mb-8">
        <Users className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold text-white tracking-tight">Your Network</h1>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 mb-8">
        <button 
          onClick={() => setActiveTab("discover")}
          className={`px-6 py-4 text-sm font-medium transition-colors ${activeTab === "discover" ? "text-primary border-b-2 border-primary" : "text-white/40 hover:text-white"}`}
        >
          Discover Builders
        </button>
        <button 
          onClick={() => setActiveTab("pending")}
          className={`px-6 py-4 text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === "pending" ? "text-primary border-b-2 border-primary" : "text-white/40 hover:text-white"}`}
        >
          Pending Requests
          {myPendingRequests.length > 0 && (
            <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">
              {myPendingRequests.length}
            </span>
          )}
        </button>
        <button 
          onClick={() => setActiveTab("connections")}
          className={`px-6 py-4 text-sm font-medium transition-colors ${activeTab === "connections" ? "text-primary border-b-2 border-primary" : "text-white/40 hover:text-white"}`}
        >
          My Connections ({myConnections.length})
        </button>
      </div>

      {activeTab === "discover" && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 bg-[#0a0d14] border border-white/5 rounded-lg p-2 max-w-md">
            <Search className="w-4 h-4 text-white/40 ml-2" />
            <input 
              type="text" 
              placeholder="Search by name or role..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-sm text-white w-full p-2"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBuilders.map(builder => {
              // Check connection status
              const existingConn = connections.find(c => 
                (c.from === currentUser.name && c.to === builder.name) || 
                (c.to === currentUser.name && c.from === builder.name)
              );

              return (
                <div key={builder.id} className="bg-[#0a0d14] border border-white/5 rounded-xl p-6 flex flex-col hover:border-white/10 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Link href={`/profile/${builder.id}`}>
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 p-[2px] cursor-pointer hover:scale-105 transition-transform">
                          <div className="w-full h-full bg-[#0a0d14] rounded-full flex items-center justify-center font-bold text-white">
                            {builder.avatar}
                          </div>
                        </div>
                      </Link>
                      <div>
                        <Link href={`/profile/${builder.id}`}>
                          <h3 className="text-white font-bold hover:text-primary transition-colors cursor-pointer">{builder.name}</h3>
                        </Link>
                        <p className="text-white/40 text-xs">{builder.role}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 mb-6">
                    {builder.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="bg-white/5 border-white/10 text-white/50 text-[10px]">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-auto">
                    {!existingConn && (
                      <Button onClick={() => handleConnect(builder.name)} className="w-full bg-[#0a66c2] text-white hover:bg-[#004182]">
                        <UserPlus className="w-4 h-4 mr-2" /> Connect
                      </Button>
                    )}
                    {existingConn?.status === "pending" && existingConn.from === currentUser.name && (
                      <Button disabled variant="outline" className="w-full bg-transparent border-white/10 text-white/50">
                        <Clock className="w-4 h-4 mr-2" /> Pending
                      </Button>
                    )}
                    {existingConn?.status === "pending" && existingConn.to === currentUser.name && (
                      <Button onClick={() => handleAccept(existingConn.id)} className="w-full bg-emerald-600 text-white hover:bg-emerald-700">
                        Accept Request
                      </Button>
                    )}
                    {existingConn?.status === "accepted" && (
                      <Button variant="outline" className="w-full bg-transparent border-primary/30 text-primary hover:bg-primary/10">
                        <UserCheck className="w-4 h-4 mr-2" /> Connected
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === "pending" && (
        <div className="space-y-4">
          {myPendingRequests.length === 0 ? (
            <div className="p-12 text-center border border-white/5 border-dashed rounded-xl">
              <p className="text-white/40">You have no pending connection requests.</p>
            </div>
          ) : (
            myPendingRequests.map(req => (
              <div key={req.id} className="flex items-center justify-between p-4 bg-[#0a0d14] border border-white/5 rounded-xl">
                <div>
                  <h3 className="text-white font-bold">{req.from}</h3>
                  <p className="text-white/40 text-sm">Wants to connect with you</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => handleDecline(req.id)} className="border-red-500/30 text-red-400 hover:bg-red-500/10">
                    Decline
                  </Button>
                  <Button onClick={() => handleAccept(req.id)} className="bg-emerald-600 hover:bg-emerald-700">
                    Accept
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === "connections" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myConnections.length === 0 ? (
            <div className="col-span-full p-12 text-center border border-white/5 border-dashed rounded-xl">
              <p className="text-white/40">You haven't connected with anyone yet.</p>
            </div>
          ) : (
            myConnections.map(conn => {
              const otherPersonName = conn.from === currentUser.name ? conn.to : conn.from;
              return (
                <div key={conn.id} className="p-6 bg-[#0a0d14] border border-white/5 rounded-xl flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
                    {otherPersonName.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-white font-bold">{otherPersonName}</h3>
                    <p className="text-white/40 text-sm">Connected</p>
                  </div>
                  <Button variant="ghost" size="icon" className="ml-auto text-white/30 hover:text-white">
                    <UserCheck className="w-5 h-5" />
                  </Button>
                </div>
              );
            })
          )}
        </div>
      )}

    </div>
  );
}
