"use client";

import { UserCircle, ArrowLeft, LogIn, UserPlus, AlertCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function LoginPage() {
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const accounts = JSON.parse(localStorage.getItem("buildtrail_accounts") || "[]");

    if (isLoginTab) {
      // Login Logic
      const user = accounts.find((acc: any) => acc.email === email && acc.password === password);
      if (!user) {
        setError("Invalid email or password.");
        return;
      }
      
      localStorage.setItem("buildtrail_session", JSON.stringify(user));
      window.location.href = "/";
    } else {
      // Signup Logic
      if (!name || !email || !password) {
        setError("All fields are required.");
        return;
      }

      const exists = accounts.find((acc: any) => acc.email === email);
      if (exists) {
        setError("An account with this email already exists! Please log in.");
        return;
      }

      const newUser = {
        name,
        email,
        password,
        avatar: name.substring(0, 2).toUpperCase()
      };

      accounts.push(newUser);
      localStorage.setItem("buildtrail_accounts", JSON.stringify(accounts));
      
      // Auto login after signup
      localStorage.setItem("buildtrail_session", JSON.stringify(newUser));
      window.location.href = "/";
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700 max-w-lg mx-auto flex flex-col items-center justify-center min-h-[75vh]">
      
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-white/10 flex items-center justify-center mb-2">
        <UserCircle className="text-blue-500 w-8 h-8" />
      </div>
      
      <h1 className="text-3xl font-bold text-white text-center">
        {isLoginTab ? "Welcome Back" : "Create an Account"}
      </h1>
      
      <div className="w-full glass-panel rounded-[2rem] p-8 mt-4 relative overflow-hidden">
        
        {/* Tabs */}
        <div className="flex bg-black/40 rounded-xl p-1 mb-8">
          <button 
            type="button"
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${isLoginTab ? "bg-white/10 text-white" : "text-white/40 hover:text-white"}`}
            onClick={() => { setIsLoginTab(true); setError(""); }}
          >
            Sign In
          </button>
          <button 
            type="button"
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${!isLoginTab ? "bg-white/10 text-white" : "text-white/40 hover:text-white"}`}
            onClick={() => { setIsLoginTab(false); setError(""); }}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-3 mb-6 flex items-center text-red-500 text-sm">
            <AlertCircle className="w-4 h-4 mr-2 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLoginTab && (
            <div className="space-y-2">
              <label className="text-xs font-semibold tracking-wider text-white/60 uppercase">Full Name</label>
              <Input 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe" 
                className="bg-black/40 border-white/10 text-white h-12 rounded-xl focus-visible:ring-primary/50"
              />
            </div>
          )}
          
          <div className="space-y-2">
            <label className="text-xs font-semibold tracking-wider text-white/60 uppercase">Email Address</label>
            <Input 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com" 
              className="bg-black/40 border-white/10 text-white h-12 rounded-xl focus-visible:ring-primary/50"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold tracking-wider text-white/60 uppercase">Password</label>
            <Input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="bg-black/40 border-white/10 text-white h-12 rounded-xl focus-visible:ring-primary/50"
              required
            />
          </div>

          <div className="pt-4 flex flex-col gap-3">
            <Button type="submit" className="w-full btn-gradient rounded-xl h-12 text-base font-semibold shadow-lg">
              {isLoginTab ? <LogIn className="w-4 h-4 mr-2" /> : <UserPlus className="w-4 h-4 mr-2" />}
              {isLoginTab ? "Sign In" : "Create Account"}
            </Button>
            
            <Link href="/" className="w-full">
              <Button type="button" variant="ghost" className="w-full rounded-xl h-12 text-white/40 hover:text-white">
                <ArrowLeft className="w-4 h-4 mr-2" /> Cancel
              </Button>
            </Link>
          </div>
        </form>

      </div>
    </div>
  );
}
