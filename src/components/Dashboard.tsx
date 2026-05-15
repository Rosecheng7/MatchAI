import React, { useState } from 'react';
import { 
  TrendingUp, 
  Rocket, 
  CheckCircle2, 
  DollarSign, 
  Plus, 
  ChevronRight, 
  Star,
  ArrowUpRight,
  Users,
  Network
} from 'lucide-react';
import { motion } from 'motion/react';

const Dashboard: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'7d' | '30d'>('7d');

  const chartData = {
    '7d': {
      values: [40, 65, 55, 85, 75, 95, 60],
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today']
    },
    '30d': {
      values: [35, 42, 58, 45, 62, 78, 85, 72, 65, 58, 45, 52, 68, 75, 82, 90, 85, 78, 72, 65, 58, 62, 75, 88, 92, 85, 78, 82, 95, 98],
      labels: Array.from({ length: 30 }, (_, i) => i === 29 ? 'Today' : `${30 - i}d ago`)
    }
  };

  const currentData = chartData[timeframe];

  const kpis = [
    { label: 'Total Matches', value: '1,284', change: '+12%', icon: Users, color: 'text-primary', bg: 'bg-primary/5', trend: 'up' },
    { label: 'Active Campaigns', value: '24', status: 'ACTIVE', icon: Rocket, color: 'text-cyan-600', bg: 'bg-cyan-50', trend: null },
    { label: 'Avg Match Score', value: '92.4%', status: 'HIGH', icon: CheckCircle2, color: 'text-slate-600', bg: 'bg-slate-50', trend: null },
    { label: 'Est. ROI', value: '$42.8k', change: '3.2x', icon: DollarSign, color: 'text-slate-700', bg: 'bg-slate-100', trend: 'up' },
  ];

  const matches = [
    { name: 'Sarah Jenkins', tags: 'Tech & Lifestyle', followers: '420k', score: 98, avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Sarah&backgroundColor=f2d3b1', star: true },
    { name: 'Marcus Thorne', tags: 'B2B SaaS', followers: '125k', score: 94, avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Marcus&backgroundColor=f2d3b1' },
    { name: 'Elena Rossi', tags: 'Creative Dir', followers: '89k', score: 91, avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=ElenaRossi&backgroundColor=f2d3b1' },
    { name: 'David Chen', tags: 'Fitness', followers: '1.2M', score: 89, avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=DavidChen&backgroundColor=f2d3b1' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">Executive Dashboard</h2>
          <p className="text-on-surface-variant mt-1">Real-time intelligence and campaign performance overview.</p>
        </div>
        <button className="primary-gradient text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 text-sm shadow-lg shadow-primary/20 hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4" />
          Create New Campaign
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className={`p-2 ${kpi.bg} rounded-lg`}>
                <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              </div>
              {kpi.change && (
                <span className="text-green-600 text-xs font-bold flex items-center bg-green-50 px-2 py-0.5 rounded-full">
                  <TrendingUp className="w-3 h-3 mr-1" /> {kpi.change}
                </span>
              )}
              {kpi.status && (
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${kpi.status === 'ACTIVE' ? 'bg-slate-100 text-slate-600' : 'bg-blue-50 text-blue-600'}`}>
                  {kpi.status}
                </span>
              )}
            </div>
            <div className="mt-4">
              <p className="text-on-surface-variant text-xs uppercase font-label tracking-widest">{kpi.label}</p>
              <h3 className="text-2xl font-bold font-headline mt-1">{kpi.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h4 className="text-xl font-bold font-headline text-on-surface">Campaign Outreach Progress</h4>
              <p className="text-sm text-on-surface-variant">Daily engagement and response metrics</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setTimeframe('7d')}
                className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${timeframe === '7d' ? 'bg-slate-100 text-on-surface' : 'text-on-surface-variant hover:bg-slate-100'}`}
              >
                7 Days
              </button>
              <button 
                onClick={() => setTimeframe('30d')}
                className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${timeframe === '30d' ? 'bg-slate-100 text-on-surface' : 'text-on-surface-variant hover:bg-slate-100'}`}
              >
                30 Days
              </button>
            </div>
          </div>
          
          <div className="flex gap-4">
            {/* Y-Axis Labels */}
            <div className="flex flex-col justify-between h-[300px] text-[10px] text-on-surface-variant font-label uppercase tracking-wider pb-1">
              <span>100%</span>
              <span>75%</span>
              <span>50%</span>
              <span>25%</span>
              <span>0%</span>
            </div>

            <div className="h-[300px] flex-1 flex items-end gap-1 relative">
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-full border-t border-slate-100"></div>)}
              </div>
              {currentData.values.map((h, i) => (
                <div key={i} className="flex-1 bg-primary/20 rounded-t-sm relative group transition-all" style={{ height: `${h}%` }}>
                  <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity rounded-t-sm"></div>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-on-surface text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                    {h}%
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-between mt-4 text-[10px] text-on-surface-variant font-label uppercase tracking-wider pl-12">
            {timeframe === '7d' ? (
              currentData.labels.map((d, i) => <span key={`${d}-${i}`}>{d}</span>)
            ) : (
              <>
                <span>30 Days Ago</span>
                <span>15 Days Ago</span>
                <span>Today</span>
              </>
            )}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 bg-slate-50 p-8 rounded-2xl shadow-sm border border-slate-100 overflow-hidden relative">
          <div className="mb-8">
            <h4 className="text-xl font-bold font-headline text-on-surface">Precision Matches</h4>
            <p className="text-sm text-on-surface-variant">Top-tier verified influencers</p>
          </div>
          <div className="space-y-6">
            {matches.map((match, i) => (
              <div key={i} className="flex items-center gap-4 group cursor-pointer">
                <div className="relative">
                  <img className="w-12 h-12 rounded-xl object-cover" src={match.avatar} alt={match.name} referrerPolicy="no-referrer" />
                  {match.star && (
                    <div className="absolute -bottom-1 -right-1 bg-cyan-600 w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                      <Star className="w-2.5 h-2.5 text-white fill-white" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h5 className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">{match.name}</h5>
                  <p className="text-xs text-on-surface-variant">{match.tags} • {match.followers}</p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold font-headline text-primary">{match.score}%</span>
                  <p className="text-[10px] text-on-surface-variant font-label uppercase tracking-tighter">Match</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-slate-200">
            <button className="w-full py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-on-surface hover:bg-white transition-colors flex items-center justify-center gap-2">
              View All Discoveries
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 bg-primary-container p-8 rounded-2xl shadow-lg shadow-primary/10 text-white flex flex-col justify-between overflow-hidden relative">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <h4 className="text-lg font-bold font-headline mb-2">ROI Efficiency</h4>
            <p className="text-white/70 text-xs mb-6">Marketing spend vs converted revenue ratio.</p>
            <div className="flex items-end gap-2 mb-4">
              <div className="text-4xl font-extrabold font-headline">3.2x</div>
              <div className="text-green-300 text-sm font-bold pb-1 flex items-center">
                <ArrowUpRight className="w-4 h-4 mr-1" /> +0.4
              </div>
            </div>
            <div className="w-full h-1.5 bg-white/20 rounded-full mb-2">
              <div className="w-3/4 h-full bg-white rounded-full"></div>
            </div>
            <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest opacity-80">
              <span>Current</span>
              <span>Target: 4.0x</span>
            </div>
          </div>
          <div className="mt-8 relative z-10">
            <p className="text-[10px] uppercase font-label tracking-wider opacity-60 mb-2">Top Performer</p>
            <div className="bg-white/10 p-3 rounded-xl flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <p className="font-bold">Fall 2024 Collection</p>
                <p className="opacity-70">Generated $12.4k ROI</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-6">
            <div className="relative h-24 w-24 flex-shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle className="text-slate-100" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                <circle className="text-primary" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset="62.8" strokeWidth="8"></circle>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold font-headline">75%</span>
              </div>
            </div>
            <div>
              <h4 className="font-bold font-headline text-on-surface">Outreach Success</h4>
              <p className="text-sm text-on-surface-variant mb-4">Percentage of successful connections this month.</p>
              <button className="text-primary text-xs font-bold uppercase tracking-widest flex items-center gap-1 hover:underline">
                Details <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
          <div className="bg-slate-50 p-8 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-6">
            <div className="h-16 w-16 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0">
              <Network className="text-white w-8 h-8" />
            </div>
            <div>
              <h4 className="font-bold font-headline text-on-surface">Network Growth</h4>
              <p className="text-sm text-on-surface-variant mb-1">New influencer matches</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-extrabold font-headline">+142</span>
                <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full uppercase">Weekly</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
