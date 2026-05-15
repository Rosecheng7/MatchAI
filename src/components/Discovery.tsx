import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  Star, 
  Instagram, 
  Youtube, 
  Twitter,
  MapPin,
  TrendingUp,
  ArrowLeft,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_INFLUENCERS } from '../constants';
import { Influencer } from '../types';

interface DiscoveryProps {
  onProfileClick: (influencer: Influencer) => void;
  onMatchReportClick: (influencer: Influencer) => void;
  onBack?: () => void;
  initialInfluencers?: Influencer[];
  analysisError?: string;
}

const Discovery: React.FC<DiscoveryProps> = ({ onProfileClick, onMatchReportClick, onBack, initialInfluencers, analysisError }) => {
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [followerRange, setFollowerRange] = useState('all');
  const [engagementRange, setEngagementRange] = useState('all');
  const [showAll, setShowAll] = useState(!initialInfluencers);
  
  const allInfluencers = showAll ? MOCK_INFLUENCERS : (initialInfluencers || MOCK_INFLUENCERS);
  
  const parseFollowers = (val: string): number => {
    const num = parseFloat(val.replace(/[^\d.]/g, ''));
    if (val.toLowerCase().includes('m')) return num * 1000000;
    if (val.toLowerCase().includes('k')) return num * 1000;
    return num;
  };

  const parseEngagement = (val: string): number => {
    return parseFloat(val.replace(/[^\d.]/g, ''));
  };

  const filteredInfluencers = useMemo(() => {
    return allInfluencers.filter(inf => {
      // Platform filter
      if (selectedPlatform !== 'all' && inf.platform !== selectedPlatform) return false;
      
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = inf.name.toLowerCase().includes(query);
        const matchesHandle = inf.handle.toLowerCase().includes(query);
        const matchesTags = inf.tags.some(tag => tag.toLowerCase().includes(query));
        if (!matchesName && !matchesHandle && !matchesTags) return false;
      }

      // Follower filter
      if (followerRange !== 'all') {
        const count = parseFollowers(inf.followers);
        if (followerRange === 'micro' && count > 100000) return false;
        if (followerRange === 'mid' && (count < 100000 || count > 500000)) return false;
        if (followerRange === 'macro' && count < 500000) return false;
      }

      // Engagement filter
      if (engagementRange !== 'all') {
        const rate = parseEngagement(inf.engagement);
        if (engagementRange === 'low' && rate > 3) return false;
        if (engagementRange === 'medium' && (rate < 3 || rate > 7)) return false;
        if (engagementRange === 'high' && rate < 7) return false;
      }

      return true;
    });
  }, [allInfluencers, selectedPlatform, searchQuery, followerRange, engagementRange]);

  const displayedInfluencers = filteredInfluencers.slice(0, visibleCount);
  const hasMore = visibleCount < filteredInfluencers.length;

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 6);
  };

  const handlePlatformChange = (platformId: string) => {
    setSelectedPlatform(platformId);
    setVisibleCount(6);
  };

  const resetFilters = () => {
    setSelectedPlatform('all');
    setSearchQuery('');
    setFollowerRange('all');
    setEngagementRange('all');
    setVisibleCount(6);
  };

  const platforms = [
    { id: 'all', label: 'All Platforms' },
    { id: 'instagram', label: 'Instagram', icon: Instagram },
    { id: 'tiktok', label: 'TikTok', icon: TrendingUp },
    { id: 'youtube', label: 'YouTube', icon: Youtube },
  ];

  const handleBack = () => {
    if (onBack) {
      onBack();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex items-start gap-4">
          {onBack && (
            <button 
              onClick={handleBack}
              className="mt-1 p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-500"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          )}
          <div>
            <h2 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">
              {showAll ? 'Discovery Engine' : 'Analysis Results'}
            </h2>
            <p className="text-on-surface-variant mt-1">
              {showAll 
                ? 'Explore our full database of high-precision influencer matches.'
                : `AI found ${initialInfluencers?.length || 0} high-precision matches for your product.`}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-3">
          {initialInfluencers && (
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button 
                onClick={() => setShowAll(false)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${!showAll ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                AI Matches
              </button>
              <button 
                onClick={() => setShowAll(true)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${showAll ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                All Creators
              </button>
            </div>
          )}
          <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-100">
            {platforms.map((p) => (
              <button 
                key={p.id}
                onClick={() => handlePlatformChange(p.id)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${selectedPlatform === p.id ? 'bg-primary text-white' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {analysisError && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-2xl bg-amber-50 border border-amber-100 text-amber-800 text-sm font-medium flex items-center gap-3 shadow-sm"
        >
          <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-4 h-4 text-amber-600" />
          </div>
          <div className="flex-1">
            <p className="font-bold">AI Matching Fallback Active</p>
            <p className="text-amber-700/80 text-xs">{analysisError}</p>
          </div>
          <button 
            onClick={handleBack}
            className="px-4 py-1.5 bg-white border border-amber-200 rounded-lg text-xs font-bold hover:bg-amber-100 transition-colors"
          >
            Retry Analysis
          </button>
        </motion.div>
      )}

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex-1 min-w-[300px] relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-10 py-3 bg-slate-50 rounded-xl border border-slate-100 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm" 
              placeholder="Search by name, handle, or niche..." 
              type="text"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Followers</span>
              <select 
                value={followerRange}
                onChange={(e) => setFollowerRange(e.target.value)}
                className="bg-transparent text-sm font-bold text-on-surface outline-none cursor-pointer"
              >
                <option value="all">All Sizes</option>
                <option value="micro">Micro (&lt;100k)</option>
                <option value="mid">Mid (100k-500k)</option>
                <option value="macro">Macro (&gt;500k)</option>
              </select>
            </div>
            <div className="w-px h-8 bg-slate-100"></div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Engagement</span>
              <select 
                value={engagementRange}
                onChange={(e) => setEngagementRange(e.target.value)}
                className="bg-transparent text-sm font-bold text-on-surface outline-none cursor-pointer"
              >
                <option value="all">Any Rate</option>
                <option value="low">&lt; 3%</option>
                <option value="medium">3% - 7%</option>
                <option value="high">&gt; 7%</option>
              </select>
            </div>
            <div className="w-px h-8 bg-slate-100"></div>
            <button 
              onClick={resetFilters}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400 hover:text-primary"
              title="Reset Filters"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {displayedInfluencers.map((influencer) => (
            <motion.div 
              layout
              key={influencer.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-6 flex flex-col gap-6 group cursor-pointer"
              onClick={() => onProfileClick(influencer)}
            >
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-md">
                    <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={influencer.avatar} alt={influencer.name} referrerPolicy="no-referrer" />
                  </div>
                  <div className="pt-1">
                    <h4 className="text-on-surface font-bold font-headline text-lg group-hover:text-primary transition-colors">{influencer.name}</h4>
                    <p className="text-on-surface-variant text-xs">{influencer.handle}</p>
                  </div>
                </div>
                <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
                  {influencer.synergy}%
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Followers</span>
                  <span className="text-sm font-bold text-on-surface">{influencer.followers}</span>
                </div>
                
                <div className="flex flex-wrap gap-1.5">
                  {influencer.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-[10px] font-bold bg-slate-50 text-slate-500 px-2 py-0.5 rounded-md uppercase tracking-tighter">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Match Reasoning</span>
                  <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-3 italic">
                    {influencer.bio || `Matches visual aesthetic and sustainable niche with a focus on ${influencer.tags.join(', ').toLowerCase()}.`}
                  </p>
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-400">
                  <MapPin className="w-3 h-3" />
                  <span className="text-[10px] font-medium">{influencer.location}</span>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onMatchReportClick(influencer);
                  }}
                  className="bg-primary/10 hover:bg-primary text-primary hover:text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-all"
                >
                  View Analysis
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {displayedInfluencers.length === 0 && (
        <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-slate-200">
          <p className="text-slate-400 font-medium">No influencers found matching these filters.</p>
          <button 
            onClick={() => {
              setSelectedPlatform('all');
              setSearchQuery('');
              setFollowerRange('all');
              setEngagementRange('all');
            }}
            className="mt-4 text-primary font-bold text-sm hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}

      {hasMore && (
        <div className="flex justify-center pt-10">
          <button 
            onClick={handleLoadMore}
            className="px-8 py-3 rounded-2xl border border-slate-200 text-sm font-bold text-on-surface hover:bg-white transition-all shadow-sm"
          >
            Load More Influencers
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default Discovery;
