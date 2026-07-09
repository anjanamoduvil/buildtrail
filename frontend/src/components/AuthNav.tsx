"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { UserCircle } from "lucide-react";

export function AuthNav() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Check if user has an active session
    const sessionStr = localStorage.getItem("buildtrail_session");
    if (sessionStr) {
      try {
        setUser(JSON.parse(sessionStr));
      } catch(e) {
        // Fallback for previous mock state if it was just "true"
        setUser({ name: "You", avatar: "YOU" });
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("buildtrail_session");
    localStorage.removeItem("buildtrail_user"); // Cleanup legacy mock
    setUser(null);
    window.location.reload();
  };

  if (user) {
    return (
      <div className="flex items-center gap-4">
        <Link href="/new-build">
          <Button className="btn-gradient rounded-full px-6 text-sm font-semibold shadow-lg shadow-primary/20">
            New Build Log
          </Button>
        </Link>
        <div 
          className="w-10 h-10 rounded-full border border-white/10 cursor-pointer flex items-center justify-center bg-primary/20 text-primary font-bold text-xs" 
          onClick={handleLogout}
          title="Click to Logout"
        >
          {user.avatar || "YOU"}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <Link href="/login">
        <Button variant="ghost" className="text-white/60 hover:text-white rounded-full">
          <UserCircle className="w-5 h-5 mr-2" /> Sign In
        </Button>
      </Link>
      <Link href="/new-build">
        <Button className="btn-gradient rounded-full px-6 text-sm font-semibold shadow-lg shadow-primary/20">
          New Build Log
        </Button>
      </Link>
    </div>
  );
}
