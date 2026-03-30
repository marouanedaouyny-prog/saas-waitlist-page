"use client";

import { useState } from "react";
import { submitToWaitlist, mockWaitlistStats } from "../lib/waitlist-mock";
import { 
  Zap, Rocket, Users, Share2, CheckCircle, ArrowRight, 
  Loader2, Trophy, Gift, Sparkles, Copy, Mail 
} from "lucide-react";

export default function WaitlistPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [signedUp, setSignedUp] = useState<any>(null);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    const result = await submitToWaitlist(email);
    setSignedUp(result);
    setLoading(false);
  };

  const copyReferral = () => {
    if (signedUp) {
      navigator.clipboard.writeText(`https://waitlist.saaspro.com?ref=${signedUp.referralCode}`);
      alert("Referral link copied!");
    }
  };

  return (
    <main className="min-h-screen bg-[#020617] text-white selection:bg-indigo-500 selection:text-white font-sans overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-600/20 blur-[120px] -z-10 rounded-full"></div>
      
      <div className="max-w-5xl mx-auto px-6 pt-24 pb-32">
        <header className="flex justify-center mb-16">
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-2 rounded-full backdrop-blur-xl animate-fade-in">
            <Zap className="text-indigo-400 fill-indigo-400" size={20}/>
            <span className="font-bold text-sm tracking-widest uppercase italic">Vortex Automation</span>
          </div>
        </header>

        {!signedUp ? (
          <section className="text-center space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-[0.9] bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
              The future of <br/> work is <span className="text-indigo-500">automatic.</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
              Join {mockWaitlistStats.activeUsers.toLocaleString()}+ professionals waiting for the world's most powerful AI workflow engine. Launching {mockWaitlistStats.launchDate}.
            </p>

            <form onSubmit={handleSignUp} className="max-w-md mx-auto relative group">
              <div className="relative flex items-center p-2 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md focus-within:border-indigo-500/50 transition duration-300">
                <Mail className="ml-4 text-slate-500" size={20} />
                <input 
                  type="email" 
                  placeholder="Enter your work email..." 
                  className="bg-transparent border-none outline-none flex-1 px-4 py-3 text-lg font-medium placeholder:text-slate-600"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button 
                  disabled={loading}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 transition shadow-lg shadow-indigo-600/20 disabled:opacity-50 active:scale-95"
                >
                  {loading ? <Loader2 className="animate-spin" size={20}/> : "Join Waitlist"}
                </button>
              </div>
              <div className="absolute -inset-1 bg-indigo-500/20 blur-xl opacity-0 group-hover:opacity-100 transition duration-500 -z-10"></div>
            </form>

            <div className="flex items-center justify-center gap-8 pt-8">
               <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-[#020617] bg-slate-800 flex items-center justify-center text-xs font-bold overflow-hidden">
                       <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                    </div>
                  ))}
               </div>
               <p className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Sparkles size={16} className="text-yellow-400"/> Limited Beta Access Remaining
               </p>
            </div>
          </section>
        ) : (
          <section className="max-w-2xl mx-auto space-y-12 animate-in zoom-in-95 duration-500">
            <div className="text-center space-y-4">
               <div className="w-20 h-20 bg-indigo-600 rounded-3xl mx-auto flex items-center justify-center shadow-2xl shadow-indigo-600/40 mb-8">
                  <CheckCircle size={40}/>
               </div>
               <h2 className="text-4xl font-extrabold">You're # {signedUp.position} on the list!</h2>
               <p className="text-slate-400 font-medium">{signedUp.message}</p>
            </div>

            {/* Viral Referral Section */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] backdrop-blur-xl space-y-6">
               <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold flex items-center gap-2"><Trophy className="text-yellow-400" size={24}/> Refer friends to skip the line</h3>
                  <span className="bg-indigo-500/20 text-indigo-400 px-4 py-1 rounded-full text-xs font-extrabold uppercase">{signedUp.referralCount} Referrals</span>
               </div>
               <div className="flex gap-3">
                  <div className="flex-1 bg-black/40 border border-white/5 p-4 rounded-2xl font-mono text-sm text-slate-400 truncate">
                    https://waitlist.saaspro.com?ref={signedUp.referralCode}
                  </div>
                  <button 
                    onClick={copyReferral}
                    className="bg-white text-black p-4 rounded-2xl hover:bg-slate-200 transition active:scale-95"
                  >
                    <Copy size={20}/>
                  </button>
               </div>
            </div>

            {/* Rewards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               {mockWaitlistStats.referralMilestones.map((m, i) => (
                 <div key={i} className="p-6 bg-white/5 border border-white/5 rounded-3xl text-center space-y-2 group hover:border-indigo-500/30 transition">
                    <div className="bg-indigo-500/10 w-10 h-10 rounded-xl flex items-center justify-center mx-auto text-indigo-400 mb-4 group-hover:bg-indigo-500 group-hover:text-white transition">
                       <Gift size={20}/>
                    </div>
                    <p className="text-lg font-bold">{m.referrals} Invites</p>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-tighter">{m.reward}</p>
                 </div>
               ))}
            </div>
          </section>
        )}

        {/* Footer info */}
        <footer className="mt-32 text-center border-t border-white/5 pt-16">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left opacity-60">
              <div className="space-y-4">
                 <h4 className="font-bold text-white uppercase tracking-widest text-xs">The Vision</h4>
                 <p className="text-sm leading-relaxed">Breaking the barriers between human creativity and mechanical execution. Built by Marouane Daouyny.</p>
              </div>
              <div className="space-y-4">
                 <h4 className="font-bold text-white uppercase tracking-widest text-xs">Technology</h4>
                 <p className="text-sm leading-relaxed">Built with Next.js 14, Tailwind CSS, and the Gemini 1.5 Flash API for high-end scalability.</p>
              </div>
              <div className="space-y-4">
                 <h4 className="font-bold text-white uppercase tracking-widest text-xs">Milestones</h4>
                 <div className="space-y-2">
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-indigo-500 w-3/4"></div>
                    </div>
                    <p className="text-[10px] font-bold uppercase">75% to Beta Launch</p>
                 </div>
              </div>
           </div>
        </footer>
      </div>
    </main>
  );
}
