import React, { useState } from 'react';
import { 
  Users, 
  Briefcase, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  MapPin, 
  Award, 
  ChevronRight, 
  Search, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Total Candidates', value: '1,24,850', icon: Users, change: '+12% this week' },
    { label: 'Active Internships', value: '45,200', icon: Briefcase, change: 'Across 12 Sectors' },
    { label: 'AI Match Accuracy', value: '96.8%', icon: Sparkles, change: 'Explainable Matching' },
    { label: 'Rural Inclusion Rate', value: '41.2%', icon: MapPin, change: '+8.5% Booster Active' },
  ];

  const candidateMatches = [
    {
      name: 'Ramesh Kumar',
      origin: 'Tier-3 (Purnia, Bihar)',
      tier: 'Rural Booster (+15%)',
      targetRole: 'Data Operations Intern',
      company: 'Tata Consultancy Services',
      matchScore: '94%',
      confidence: 'High (Verified Skills)',
      skills: ['Python', 'SQL', 'Data Entry', 'Excel'],
      gap: 'Needs basic Tableau orientation (3-hr module available)'
    },
    {
      name: 'Priya Sharma',
      origin: 'Tier-2 (Indore, MP)',
      tier: 'Merit + Quotas',
      targetRole: 'Junior Frontend Developer',
      company: 'Infosys',
      matchScore: '89%',
      confidence: 'Medium (Skill Verification Pending)',
      skills: ['React', 'JavaScript', 'Tailwind CSS'],
      gap: 'Git workflow verification needed'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Top Header */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 text-white p-2 rounded-lg font-bold text-sm tracking-widest">
              PMIS
            </div>
            <div>
              <h1 className="text-base font-semibold text-slate-900 leading-none">PM Internship Scheme</h1>
              <p className="text-xs text-slate-500 mt-0.5">SIH Smart Allocation Engine</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search candidates, schemes..." 
                className="pl-9 pr-4 py-1.5 text-sm bg-slate-100 border-none rounded-md focus:outline-none focus:ring-2 focus:ring-slate-400 w-64"
              />
            </div>
            <div className="h-4 w-px bg-slate-200"></div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Allocation Cycle
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs">
                <div className="flex items-center justify-between text-slate-500 mb-3">
                  <span className="text-xs font-medium tracking-wide text-slate-500 uppercase">{item.label}</span>
                  <Icon className="w-4 h-4 text-slate-700" />
                </div>
                <div className="text-2xl font-bold text-slate-900 tracking-tight">{item.value}</div>
                <div className="text-xs text-emerald-600 mt-1 font-medium">{item.change}</div>
              </div>
            );
          })}
        </div>

        {/* Action Tabs */}
        <div className="flex border-b border-slate-200 mb-6 gap-6 text-sm font-medium">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`pb-3 border-b-2 transition-colors ${activeTab === 'overview' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
          >
            Explainable Allocations (XAI)
          </button>
          <button 
            onClick={() => setActiveTab('booster')}
            className={`pb-3 border-b-2 transition-colors ${activeTab === 'booster' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
          >
            Rural Opportunity Booster
          </button>
          <button 
            onClick={() => setActiveTab('verification')}
            className={`pb-3 border-b-2 transition-colors ${activeTab === 'verification' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
          >
            Skill Confidence & Fake Resume Check
          </button>
        </div>

        {/* Explainable Match Cards Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Automated Candidate Allocations</h2>
            
            {candidateMatches.map((candidate, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold text-slate-900">{candidate.name}</h3>
                      <span className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">{candidate.origin}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Matched to <span className="font-medium text-slate-800">{candidate.targetRole}</span> at <span className="font-medium text-slate-800">{candidate.company}</span></p>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-bold text-slate-900">{candidate.matchScore}</span>
                    <p className="text-xs text-emerald-600 font-medium">Match Confidence</p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400 font-medium block mb-1">ALLOCATION REASONING (XAI)</span>
                    <p className="text-slate-600 leading-relaxed">
                      High domain alignment with candidates from underrepresented districts. Meets 2-tier eligibility quota.
                    </p>
                  </div>
                  <div>
                    <span className="text-slate-400 font-medium block mb-1">SKILL GAP ANALYSIS</span>
                    <p className="text-slate-600 leading-relaxed">{candidate.gap}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                  <div className="flex gap-1.5">
                    {candidate.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-200">{skill}</span>
                    ))}
                  </div>
                  <button className="text-slate-900 font-medium hover:underline inline-flex items-center gap-1">
                    View Allocation Audit <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Allocation Controls Sidebar */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Engine Controls</h2>
            <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-700 block mb-1.5">Merit vs Quota Weighting</label>
                <input type="range" className="w-full accent-slate-900" defaultValue="60" />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>Merit-first (60%)</span>
                  <span>Inclusivity (40%)</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <label className="text-xs font-medium text-slate-700 block mb-1.5">Rural Opportunity Booster</label>
                <div className="flex items-center justify-between text-xs bg-slate-50 p-2.5 rounded border border-slate-200">
                  <span className="text-slate-700">Tier 3/4 District Priority</span>
                  <span className="font-semibold text-emerald-600">+15% Weight</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-2 px-4 rounded-lg text-xs transition-colors shadow-xs">
                  Re-run Allocation Engine
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}