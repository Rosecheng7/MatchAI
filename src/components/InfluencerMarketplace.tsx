import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  Star, 
  Instagram, 
  Youtube, 
  TrendingUp,
  MapPin,
  ArrowLeft,
  X,
  Globe,
  LayoutGrid,
  List,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_INFLUENCERS } from '../constants';
import { Influencer } from '../types';

interface InfluencerMarketplaceProps {
  onProfileClick: (influencer: Influencer) => void;
  onMatchReportClick: (influencer: Influencer) => void;
}

const InfluencerMarketplace: React.FC<InfluencerMarketplaceProps> = ({ onProfileClick, onMatchReportClick }) => {
  const [visibleCount, setVisibleCount] = useState(9);
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [followerRange, setFollowerRange] = useState('all');
  const [engagementRange, setEngagementRange] = useState('all');
  const [selectedNiche, setSelectedNiche] = useState('all');
  const [budgetRange, setBudgetRange] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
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
    return MOCK_INFLUENCERS.filter(inf => {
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

      // Niche filter
      if (selectedNiche !== 'all') {
        if (!inf.tags.some(tag => tag.toLowerCase().includes(selectedNiche.toLowerCase()))) return false;
      }

      // Budget filter
      if (budgetRange !== 'all' && inf.budgetRange) {
        if (budgetRange === 'low' && !inf.budgetRange.includes('$1k') && !inf.budgetRange.includes('$3k') && !inf.budgetRange.includes('$5k')) return false;
        if (budgetRange === 'mid' && !inf.budgetRange.includes('$5k') && !inf.budgetRange.includes('$10k') && !inf.budgetRange.includes('$15k') && !inf.budgetRange.includes('$20k')) return false;
        if (budgetRange === 'high' && !inf.budgetRange.includes('$20k') && !inf.budgetRange.includes('$50k')) return false;
      }

      return true;
    });
  }, [selectedPlatform, searchQuery, followerRange, engagementRange, selectedNiche, budgetRange]);

  const displayedInfluencers = filteredInfluencers.slice(0, visibleCount);
  const hasMore = visibleCount < filteredInfluencers.length;

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 9);
  };

  const resetFilters = () => {
    setSelectedPlatform('all');
    setSearchQuery('');
    setFollowerRange('all');
    setEngagementRange('all');
    setSelectedNiche('all');
    setBudgetRange('all');
    setVisibleCount(9);
  };

  const platforms = [
    { id: 'all', label: 'All', icon: Globe },
    { id: 'instagram', label: 'Instagram', icon: Instagram },
    { id: 'tiktok', label: 'TikTok', icon: TrendingUp },
    { id: 'youtube', label: 'YouTube', icon: Youtube },
  ];

  const niches = ['Fashion', 'Sports', 'Tech', 'Travel', 'Lifestyle', 'Beauty', 'Gaming', 'Food', 'Fitness', 'Home Decor', 'Sustainability'];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface">Influencer Marketplace</h2>
          <p className="text-on-surface-variant mt-2 text-lg">Discover and connect with the world's most impactful creators.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-100">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-primary/10 text-primary' : 'text-slate-400 hover:bg-slate-50'}`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-primary/10 text-primary' : 'text-slate-400 hover:bg-slate-50'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
          <button className="px-6 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            AI Recommendations
          </button>
        </div>
      </header>

      {/* Advanced Filters Bar */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-8">
        <div className="flex flex-wrap items-center gap-8">
          {/* Search */}
          <div className="flex-1 min-w-[300px] relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-10 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-primary/10 transition-all outline-none text-base font-medium" 
              placeholder="Search by name, handle, or niche..." 
              type="text"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Filters Group */}
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest ml-1">Platform</span>
              <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-100">
                {platforms.map((p) => (
                  <button 
                    key={p.id}
                    onClick={() => setSelectedPlatform(p.id)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${selectedPlatform === p.id ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-10 w-px bg-slate-100 hidden md:block"></div>

            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest ml-1">Followers</span>
              <select 
                value={followerRange}
                onChange={(e) => setFollowerRange(e.target.value)}
                className="bg-slate-50 px-4 py-2.5 rounded-xl text-sm font-bold text-on-surface outline-none cursor-pointer border border-slate-100 hover:border-slate-200 transition-colors"
              >
                <option value="all">All Sizes</option>
                <option value="micro">Micro (&lt;100k)</option>
                <option value="mid">Mid (100k-500k)</option>
                <option value="macro">Macro (&gt;500k)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest ml-1">Engagement</span>
              <select 
                value={engagementRange}
                onChange={(e) => setEngagementRange(e.target.value)}
                className="bg-slate-50 px-4 py-2.5 rounded-xl text-sm font-bold text-on-surface outline-none cursor-pointer border border-slate-100 hover:border-slate-200 transition-colors"
              >
                <option value="all">Any Rate</option>
                <option value="low">&lt; 3%</option>
                <option value="medium">3% - 7%</option>
                <option value="high">&gt; 7%</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest ml-1">Budget</span>
              <select 
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                className="bg-slate-50 px-4 py-2.5 rounded-xl text-sm font-bold text-on-surface outline-none cursor-pointer border border-slate-100 hover:border-slate-200 transition-colors"
              >
                <option value="all">Any Budget</option>
                <option value="low">Budget (&lt; $5k)</option>
                <option value="mid">Standard ($5k - $20k)</option>
                <option value="high">Premium (&gt; $20k)</option>
              </select>
            </div>

            <button 
              onClick={resetFilters}
              className="mt-5 p-2.5 hover:bg-slate-100 rounded-xl transition-colors text-slate-400 hover:text-primary"
              title="Reset Filters"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Categories Chips */}
        <div className="pt-6 border-t border-slate-50">
          <div className="flex items-center gap-4 mb-4">
            <Filter className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Browse by Category</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={() => setSelectedNiche('all')}
              className={`px-6 py-2.5 rounded-2xl text-sm font-bold transition-all border-2 ${selectedNiche === 'all' ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' : 'bg-white border-slate-100 text-slate-500 hover:border-slate-200 hover:bg-slate-50'}`}
            >
              All Creators
            </button>
            {niches.map(niche => (
              <button 
                key={niche}
                onClick={() => setSelectedNiche(niche)}
                className={`px-6 py-2.5 rounded-2xl text-sm font-bold transition-all border-2 ${selectedNiche === niche ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' : 'bg-white border-slate-100 text-slate-500 hover:border-slate-200 hover:bg-slate-50'}`}
              >
                {niche}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Influencers List */}
      <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" : "space-y-4"}>
        <AnimatePresence mode="popLayout">
          {displayedInfluencers.map((influencer) => (
            <motion.div 
              layout
              key={influencer.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              whileHover={{ y: -8 }}
              className={`bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-8 flex flex-col gap-6 group cursor-pointer transition-all hover:shadow-xl hover:shadow-slate-200/50 ${viewMode === 'list' ? 'flex-row items-center py-4' : ''}`}
              onClick={() => onProfileClick(influencer)}
            >
              <div className={`flex justify-between items-start ${viewMode === 'list' ? 'w-full' : ''}`}>
                <div className="flex gap-6 items-center">
                  <div className={`relative ${viewMode === 'list' ? 'w-16 h-16' : 'w-24 h-24'}`}>
                    <div className="w-full h-full rounded-3xl overflow-hidden shadow-lg">
                      <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={influencer.avatar} alt={influencer.name} referrerPolicy="no-referrer" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow-md">
                      {influencer.platform === 'instagram' ? <Instagram className="w-4 h-4 text-pink-600" /> : <TrendingUp className="w-4 h-4 text-black" />}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-on-surface font-bold font-headline text-xl group-hover:text-primary transition-colors">{influencer.name}</h4>
                    <p className="text-on-surface-variant text-sm font-medium">{influencer.handle}</p>
                    {viewMode === 'list' && (
                      <div className="flex gap-4 mt-1">
                        <span className="text-xs font-bold text-slate-400">{influencer.followers} Followers</span>
                        <span className="text-xs font-bold text-primary">{influencer.engagement} Engagement</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {viewMode === 'grid' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-3 rounded-2xl">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Followers</span>
                      <span className="text-base font-bold text-on-surface">{influencer.followers}</span>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-2xl">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Engagement</span>
                      <span className="text-base font-bold text-primary">{influencer.engagement}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {influencer.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="text-[11px] font-bold bg-slate-50 text-slate-500 px-3 py-1 rounded-lg uppercase tracking-tight border border-slate-100">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-2 font-medium">
                    {influencer.bio || `Top-tier creator in the ${influencer.tags[0]} space with a highly engaged audience.`}
                  </p>
                </div>
              )}

              <div className={`mt-auto pt-6 border-t border-slate-50 flex items-center justify-between ${viewMode === 'list' ? 'border-t-0 pt-0 ml-auto gap-8' : ''}`}>
                <div className="flex items-center gap-2 text-slate-400">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs font-bold">{influencer.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onProfileClick(influencer);
                    }}
                    className="bg-primary text-white px-8 py-3 rounded-2xl text-sm font-bold transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-95"
                  >
                    Full Profile
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {displayedInfluencers.length === 0 && (
        <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-10 h-10 text-slate-300" />
          </div>
          <h3 className="text-2xl font-bold text-on-surface mb-2">No creators found</h3>
          <p className="text-slate-400 font-medium max-w-md mx-auto">Try adjusting your filters or search terms to find more influencers.</p>
          <button 
            onClick={resetFilters}
            className="mt-8 text-primary font-bold text-base hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}

      {hasMore && (
        <div className="flex justify-center pt-12">
          <button 
            onClick={handleLoadMore}
            className="px-12 py-4 rounded-2xl border-2 border-slate-100 text-base font-bold text-on-surface hover:bg-white hover:border-primary/20 transition-all shadow-sm active:scale-95"
          >
            Load More Influencers
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default InfluencerMarketplace;
