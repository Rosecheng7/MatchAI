import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Instagram, 
  Youtube, 
  Twitter, 
  MapPin, 
  TrendingUp, 
  CheckCircle2, 
  Star, 
  ArrowUpRight, 
  MessageSquare, 
  Plus,
  BarChart2,
  PieChart,
  Users,
  ImageIcon,
  Sparkles,
  Info,
  Mail
} from 'lucide-react';
import { motion } from 'motion/react';
import { Influencer } from '../types';

interface InfluencerProfileProps {
  influencer: Influencer;
  onBack: () => void;
  onMatchReportClick: (influencer: Influencer) => void;
}

const InfluencerProfile: React.FC<InfluencerProfileProps> = ({ influencer, onBack, onMatchReportClick }) => {
  const [activeDemographicTab, setActiveDemographicTab] = useState<'age' | 'gender' | 'interests'>('age');

  const metrics = [
    { label: 'Followers', value: influencer.followers, change: '+12.4%', icon: Users },
    { label: 'Engagement', value: influencer.engagement, change: '+0.8%', icon: TrendingUp },
    { label: 'Avg. Reach', value: '142K', change: '+5.2%', icon: BarChart2 },
    { label: 'Est. ROI', value: influencer.roi || '3.2x', change: '+0.4', icon: ArrowUpRight },
  ];

  const gallery = [
    'https://picsum.photos/seed/content1/400/400',
    'https://picsum.photos/seed/content2/400/400',
    'https://picsum.photos/seed/content3/400/400',
    'https://picsum.photos/seed/content4/400/400',
    'https://picsum.photos/seed/content5/400/400',
    'https://picsum.photos/seed/content6/400/400',
    'https://picsum.photos/seed/content7/400/400',
    'https://picsum.photos/seed/content8/400/400',
    'https://picsum.photos/seed/content9/400/400',
  ];

  // Logic from MatchReport for dynamic data
  const getHash = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = ((hash << 5) - hash) + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash);
  };

  const hash = getHash(influencer.id);
  const age25_34 = 45 + (hash % 20);
  const age18_24 = 10 + (hash % 15);
  const age35_44 = 100 - age25_34 - age18_24 - 10;
  const age45_plus = 10;

  const femalePercent = influencer.demographics?.gender.female || (55 + (hash % 25));
  const malePercent = influencer.demographics?.gender.male || (100 - femalePercent - (influencer.demographics?.gender.other || 0));

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-10 pb-20"
    >
      <header className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-on-surface transition-colors font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Marketplace
        </button>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-on-surface hover:bg-white transition-all shadow-sm flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Contact Influencer
          </button>
          <button className="primary-gradient text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 text-sm shadow-lg shadow-primary/20 hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" />
            Add to Campaign
          </button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-4 space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl"></div>
            <div className="relative z-10">
              <div className="relative inline-block mb-6">
                <img className="w-32 h-32 rounded-[2rem] object-cover border-4 border-white shadow-xl" src={influencer.avatar} alt={influencer.name} referrerPolicy="no-referrer" />
                <div className="absolute -bottom-2 -right-2 bg-primary w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                  <Star className="w-4 h-4 text-white fill-white" />
                </div>
              </div>
              <h3 className="text-2xl font-extrabold font-headline text-on-surface">{influencer.name}</h3>
              <p className="text-primary font-bold text-sm mb-4">{influencer.handle}</p>
              <div className="flex items-center justify-center gap-2 text-slate-400 text-xs mb-6">
                <MapPin className="w-3 h-3" />
                <span>{influencer.location}</span>
                <span className="mx-1">•</span>
                {influencer.platform === 'instagram' && <Instagram className="w-3 h-3" />}
                {influencer.platform === 'tiktok' && <TrendingUp className="w-3 h-3" />}
                {influencer.platform === 'youtube' && <Youtube className="w-3 h-3" />}
                <span className="uppercase font-bold tracking-wider">{influencer.platform}</span>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {influencer.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-50 text-slate-500 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-slate-100">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h4 className="text-xl font-bold font-headline text-on-surface">Creator Background</h4>
              <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                Verified Profile
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h5 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">About</h5>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {influencer.bio || `${influencer.name} is a leading voice in the ${influencer.tags[0]} space, known for high-quality storytelling and authentic audience connection. Based in ${influencer.location}, they have built a community focused on ${influencer.tags.slice(1).join(' and ')}.`}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Experience</h5>
                  <p className="text-sm font-bold text-on-surface">5+ Years</p>
                </div>
                <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Primary Niche</h5>
                  <p className="text-sm font-bold text-on-surface">{influencer.tags[0]}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <h5 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Notable Collaborations</h5>
                <div className="flex flex-wrap gap-2">
                  {['Nike', 'Apple', 'Samsung', 'Vogue'].slice(0, 2 + (influencer.name.length % 3)).map((brand, i) => (
                    <span key={i} className="px-2 py-1 bg-slate-50 border border-slate-100 rounded text-[10px] font-medium text-slate-600">
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Campaign Ideas moved here */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <Sparkles className="text-primary w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold font-headline text-on-surface">Campaign Ideas</h3>
            </div>
            <div className="space-y-4">
              {(influencer.campaignIdeas || [
                'Product unboxing with a focus on sustainable packaging.',
                'A "Day in the Life" series featuring the product in daily routines.',
                'Interactive Q&A session about the product\'s key features.'
              ]).map((idea, i) => (
                <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex gap-4 group hover:border-primary/30 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-xs font-bold text-primary shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {idea}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8 space-y-8">
          {/* Creator Performance Insights Section */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <BarChart2 className="text-primary w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold font-headline text-on-surface">Creator Performance Insights</h3>
              </div>
              <div className="space-y-6">
                <p className="text-on-surface-variant leading-relaxed text-lg">
                  {influencer.bio || `${influencer.name} consistently delivers high-impact content in the ${influencer.tags[0]} space. Their content strategy focuses on authentic storytelling, resulting in strong community trust and consistent engagement across ${influencer.tags.slice(1).join(' and ')} topics.`}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <TrendingUp className="text-primary w-5 h-5 mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium text-on-surface">Consistent engagement rate exceeding category benchmarks.</span>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <CheckCircle2 className="text-primary w-5 h-5 mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium text-on-surface">High content quality with professional-grade production value.</span>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Users className="text-primary w-5 h-5 mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium text-on-surface">Strong community sentiment and active comment section interaction.</span>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Star className="text-primary w-5 h-5 mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium text-on-surface">Proven track record of successful long-term brand partnerships.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-slate-50 rounded-lg">
                    <metric.icon className="w-4 h-4 text-slate-500" />
                  </div>
                  <span className="text-green-600 text-[10px] font-bold bg-green-50 px-2 py-0.5 rounded-full">
                    {metric.change}
                  </span>
                </div>
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">{metric.label}</p>
                <h4 className="text-xl font-bold font-headline mt-1">{metric.value}</h4>
              </div>
            ))}
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold font-headline text-on-surface">Audience Demographics</h3>
              <div className="flex gap-2 bg-slate-50 p-1 rounded-xl">
                <button 
                  onClick={() => setActiveDemographicTab('age')}
                  className={`px-4 py-1.5 shadow-sm text-xs font-bold rounded-lg transition-all ${activeDemographicTab === 'age' ? 'bg-white text-primary' : 'text-slate-500 hover:bg-white/50'}`}
                >
                  Age
                </button>
                <button 
                  onClick={() => setActiveDemographicTab('gender')}
                  className={`px-4 py-1.5 shadow-sm text-xs font-bold rounded-lg transition-all ${activeDemographicTab === 'gender' ? 'bg-white text-primary' : 'text-slate-500 hover:bg-white/50'}`}
                >
                  Gender
                </button>
                <button 
                  onClick={() => setActiveDemographicTab('interests')}
                  className={`px-4 py-1.5 shadow-sm text-xs font-bold rounded-lg transition-all ${activeDemographicTab === 'interests' ? 'bg-white text-primary' : 'text-slate-500 hover:bg-white/50'}`}
                >
                  Interests
                </button>
              </div>
            </div>
            
            <div className="min-h-[200px]">
              {activeDemographicTab === 'age' && (
                <div className="space-y-6">
                  {[
                    { label: '18-24', val: age18_24, color: 'bg-slate-200' },
                    { label: '25-34 (Core)', val: age25_34, color: 'bg-primary' },
                    { label: '35-44', val: age35_44, color: 'bg-slate-400' },
                    { label: '45+', val: age45_plus, color: 'bg-slate-100' },
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                        <span className={item.label.includes('Core') ? 'text-on-surface' : ''}>{item.label}</span>
                        <span className={item.label.includes('Core') ? 'text-on-surface' : ''}>{item.val}%</span>
                      </div>
                      <div className="h-3 bg-slate-50 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${item.val}%` }}
                          transition={{ duration: 1, delay: 0.2 * i }}
                          className={`h-full ${item.color}`}
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeDemographicTab === 'gender' && (
                <div className="flex flex-col items-center justify-center h-full space-y-8 py-4">
                  <div className="flex items-end gap-8 w-full max-w-md">
                    <div className="flex-1 flex flex-col items-center gap-4">
                      <div className="w-full bg-slate-50 rounded-2xl relative h-48 flex items-end overflow-hidden">
                        <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: `${femalePercent}%` }}
                          className="w-full bg-primary/20 border-t-4 border-primary"
                        />
                        <span className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-primary">{femalePercent}%</span>
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Female</span>
                    </div>
                    <div className="flex-1 flex flex-col items-center gap-4">
                      <div className="w-full bg-slate-50 rounded-2xl relative h-48 flex items-end overflow-hidden">
                        <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: `${malePercent}%` }}
                          className="w-full bg-slate-200 border-t-4 border-slate-400"
                        />
                        <span className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-slate-600">{malePercent}%</span>
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Male</span>
                    </div>
                  </div>
                </div>
              )}

              {activeDemographicTab === 'interests' && (
                <div className="flex flex-wrap gap-3 py-4">
                  {(influencer.demographics?.interests || ['Technology', 'Sustainability', 'Design', 'Travel', 'Wellness']).map((interest, i) => (
                    <motion.div
                      key={interest}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-1"
                    >
                      <span className="text-sm font-bold text-on-surface">{interest}</span>
                      <span className="text-[10px] font-bold text-primary uppercase tracking-widest">High Affinity</span>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h4 className="text-xl font-bold font-headline text-on-surface">Content Gallery</h4>
              <div className="flex gap-2">
                <button className="p-2 bg-white rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50">
                  <ImageIcon className="w-4 h-4" />
                </button>
                <button className="p-2 bg-white rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50">
                  <BarChart2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {gallery.map((img, i) => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden group relative cursor-pointer shadow-sm">
                  <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={img} alt="Gallery content" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="flex gap-4 text-white">
                      <div className="text-center">
                        <p className="text-lg font-bold">12k</p>
                        <p className="text-[8px] uppercase font-bold tracking-widest">Likes</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold">428</p>
                        <p className="text-[8px] uppercase font-bold tracking-widest">Comments</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default InfluencerProfile;
