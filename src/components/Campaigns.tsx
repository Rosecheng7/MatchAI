import React from 'react';
import { 
  Plus, 
  MoreHorizontal, 
  Clock, 
  CheckCircle2, 
  Play, 
  AlertCircle,
  Search,
  Filter
} from 'lucide-react';
import { motion } from 'motion/react';
import { MOCK_CAMPAIGNS } from '../constants';
import { Campaign } from '../types';

const TrendingUp = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );

const Campaigns: React.FC = () => {
  const columns = [
    { id: 'prospective', label: 'Prospective', icon: Search, color: 'bg-slate-100 text-slate-600' },
    { id: 'negotiation', label: 'In Negotiation', icon: Clock, color: 'bg-blue-50 text-blue-600' },
    { id: 'content', label: 'Awaiting Content', icon: Play, color: 'bg-cyan-50 text-cyan-600' },
    { id: 'live', label: 'Live', icon: TrendingUp, color: 'bg-green-50 text-green-600' },
    { id: 'completed', label: 'Completed', icon: CheckCircle2, color: 'bg-slate-900 text-white' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8 h-[calc(100vh-10rem)] flex flex-col"
    >
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">Campaign Management</h2>
          <p className="text-on-surface-variant mt-1">Track and manage your active influencer partnerships.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              className="pl-10 pr-4 py-2 bg-white rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm" 
              placeholder="Filter campaigns..." 
              type="text"
            />
          </div>
          <button className="bg-white p-2.5 rounded-xl shadow-sm border border-slate-200 text-slate-500 hover:bg-slate-50">
            <Filter className="w-5 h-5" />
          </button>
          <button className="primary-gradient text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 text-sm shadow-lg shadow-primary/20 hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" />
            New Campaign
          </button>
        </div>
      </header>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
        {columns.map((col) => (
          <div key={col.id} className="w-80 flex-shrink-0 flex flex-col gap-4">
            <div className={`p-4 rounded-2xl flex items-center justify-between ${col.color}`}>
              <div className="flex items-center gap-2">
                <col.icon className="w-4 h-4" />
                <h4 className="font-bold font-headline text-sm">{col.label}</h4>
              </div>
              <span className="text-xs font-bold opacity-60">
                {MOCK_CAMPAIGNS.filter(c => c.status === col.id).length}
              </span>
            </div>

            <div className="flex-1 space-y-4">
              {MOCK_CAMPAIGNS.filter(c => c.status === col.id).map((campaign) => (
                <motion.div 
                  key={campaign.id}
                  whileHover={{ y: -2 }}
                  className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4 group cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <img className="w-10 h-10 rounded-xl object-cover" src={campaign.influencerAvatar} alt={campaign.influencerName} referrerPolicy="no-referrer" />
                      <div>
                        <h5 className="font-bold text-sm text-on-surface group-hover:text-primary transition-colors">{campaign.influencerName}</h5>
                        <p className="text-[10px] text-slate-400 font-medium">{campaign.productName}</p>
                      </div>
                    </div>
                    <button className="text-slate-300 hover:text-slate-500">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {campaign.tags.map((tag, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-50 text-slate-500 rounded-md text-[9px] font-bold uppercase tracking-wider border border-slate-100">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-[10px] font-bold">
                        {campaign.matchScore}% Match
                      </div>
                    </div>
                    {campaign.budget && (
                      <span className="text-xs font-bold text-on-surface">{campaign.budget}</span>
                    )}
                    {campaign.progress !== undefined && (
                      <div className="flex-1 ml-4 space-y-1">
                        <div className="flex justify-between text-[9px] font-bold text-slate-400">
                          <span>Progress</span>
                          <span>{campaign.progress}%</span>
                        </div>
                        <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${campaign.progress}%` }}></div>
                        </div>
                      </div>
                    )}
                    {campaign.dueDate && (
                      <div className="flex items-center gap-1 text-red-500">
                        <AlertCircle className="w-3 h-3" />
                        <span className="text-[10px] font-bold">Due in {campaign.dueDate}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              
              <button className="w-full py-3 rounded-2xl border-2 border-dashed border-slate-200 text-slate-400 hover:border-slate-300 hover:text-slate-500 transition-all flex items-center justify-center gap-2 text-sm font-medium">
                <Plus className="w-4 h-4" />
                Add Item
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Campaigns;
