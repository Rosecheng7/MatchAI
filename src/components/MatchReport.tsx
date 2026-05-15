import React from 'react';
import { 
  CheckCircle2, 
  Users, 
  TrendingUp, 
  MapPin, 
  Mail, 
  Globe,
  ArrowUpRight,
  Info,
  ArrowLeft,
  Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';

import { Influencer } from '../types';

interface MatchReportProps {
  influencer: Influencer;
  onBack: () => void;
}

const MatchReport: React.FC<MatchReportProps> = ({ influencer, onBack }) => {
  // Generate dynamic rationale based on tags
  const primaryTag = influencer.tags[0] || 'Content Creation';
  const secondaryTag = influencer.tags[1] || 'Digital Strategy';
  
  // Simple hash function to get consistent random-ish values for an influencer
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
  const otherPercent = influencer.demographics?.gender.other || 0;

  const [activeTab, setActiveTab] = React.useState<'age' | 'gender' | 'interests'>('age');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-12"
    >
      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-on-surface transition-colors font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>

      {/* Header Section */}
      <section className="flex flex-col md:flex-row justify-between items-end gap-6 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-3xl overflow-hidden ring-4 ring-white shadow-xl">
              <img 
                alt={`${influencer.name} Profile`} 
                className="w-full h-full object-cover" 
                src={influencer.avatar}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow-md">
              <CheckCircle2 className="text-primary w-5 h-5 fill-primary text-white" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface">{influencer.name}</h2>
              <span className="text-on-surface-variant font-medium text-lg">{influencer.handle}</span>
            </div>
            <div className="flex flex-wrap gap-4 mt-2">
              <span className="flex items-center gap-1 text-sm text-on-surface-variant">
                <Users className="w-4 h-4" /> {influencer.followers} Followers
              </span>
              <span className="flex items-center gap-1 text-sm text-on-surface-variant">
                <TrendingUp className="w-4 h-4" /> {influencer.engagement} Engagement
              </span>
              <span className="flex items-center gap-1 text-sm text-on-surface-variant">
                <MapPin className="w-4 h-4" /> {influencer.location}
              </span>
              {influencer.budgetRange && (
                <span className="flex items-center gap-1 text-sm text-primary font-bold">
                  <Globe className="w-4 h-4" /> {influencer.budgetRange}
                </span>
              )}
            </div>
          </div>
        </div>
        <button className="px-8 py-3 bg-gradient-to-br from-primary to-primary-container text-white font-bold rounded-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2 shadow-lg shadow-primary/20">
          <Mail className="w-5 h-5" />
          Start Outreach
        </button>
      </section>

      {/* Bento Grid Analysis */}
      <div className="grid grid-cols-12 gap-6">
        {/* Match Rationale (Large Card) */}
        <div className="col-span-12 lg:col-span-8 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-6">
            <div className="max-w-xl">
              <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase tracking-widest mb-4 inline-block">AI Synergy Analysis</span>
              <h3 className="text-2xl font-bold font-headline text-on-surface">Why {influencer.handle} fits your brand</h3>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Match Score</p>
              <h3 className="text-6xl font-extrabold font-headline text-primary tracking-tighter">{influencer.synergy}%</h3>
            </div>
          </div>
          <div className="space-y-6">
            <p className="text-on-surface-variant leading-relaxed text-lg">
              {influencer.bio || `${influencer.name}'s content strategy aligns precisely with your product's positioning in the ${primaryTag} space. Our analysis of their last 50 posts reveals a high sentiment match with your target demographic interested in ${secondaryTag}.`}
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-on-surface font-medium">
                <CheckCircle2 className="text-primary w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>High affinity with high-intent purchasers in {influencer.tags.slice(0, 2).join(' & ')}.</span>
              </li>
              <li className="flex items-start gap-3 text-on-surface font-medium">
                <CheckCircle2 className="text-primary w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>Visual aesthetic matches your core brand guidelines ({(influencer.synergy - 2)}% match).</span>
              </li>
              <li className="flex items-start gap-3 text-on-surface font-medium">
                <CheckCircle2 className="text-primary w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>History of driving {influencer.roi || '3.2x'} higher conversion on comparable {primaryTag} products.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Historical ROI (Small Card) */}
        <div className="col-span-12 lg:col-span-4 bg-primary text-white p-8 rounded-3xl flex flex-col justify-between shadow-lg shadow-primary/10">
          <div>
            <h3 className="text-xl font-bold font-headline mb-1">Historical ROI</h3>
            <p className="text-white/70 text-sm">Benchmarks from similar campaigns</p>
          </div>
          <div className="py-8">
            <div className="text-5xl font-extrabold font-headline mb-4">{influencer.roi || '4.2x'}</div>
            <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '80%' }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-white"
              ></motion.div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
            <div>
              <p className="text-[10px] uppercase font-bold text-white/60 tracking-wider">Avg. CPA</p>
              <p className="text-lg font-bold">${(10 + (hash % 15)).toFixed(2)}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-white/60 tracking-wider">Retention</p>
              <p className="text-lg font-bold">{60 + (hash % 20)}%</p>
            </div>
          </div>
        </div>

        {/* Audience Demographics (Detailed Card) */}
        <div className="col-span-12 lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold font-headline text-on-surface">Audience Demographics</h3>
            <div className="flex gap-2 bg-slate-50 p-1 rounded-xl">
              <button 
                onClick={() => setActiveTab('age')}
                className={`px-4 py-1.5 shadow-sm text-xs font-bold rounded-lg transition-all ${activeTab === 'age' ? 'bg-white text-primary' : 'text-slate-500 hover:bg-white/50'}`}
              >
                Age
              </button>
              <button 
                onClick={() => setActiveTab('gender')}
                className={`px-4 py-1.5 shadow-sm text-xs font-bold rounded-lg transition-all ${activeTab === 'gender' ? 'bg-white text-primary' : 'text-slate-500 hover:bg-white/50'}`}
              >
                Gender
              </button>
              <button 
                onClick={() => setActiveTab('interests')}
                className={`px-4 py-1.5 shadow-sm text-xs font-bold rounded-lg transition-all ${activeTab === 'interests' ? 'bg-white text-primary' : 'text-slate-500 hover:bg-white/50'}`}
              >
                Interests
              </button>
            </div>
          </div>
          
          <div className="min-h-[200px]">
            {activeTab === 'age' && (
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

            {activeTab === 'gender' && (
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
                  {otherPercent > 0 && (
                    <div className="flex-1 flex flex-col items-center gap-4">
                      <div className="w-full bg-slate-50 rounded-2xl relative h-48 flex items-end overflow-hidden">
                        <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: `${otherPercent}%` }}
                          className="w-full bg-slate-100 border-t-4 border-slate-300"
                        />
                        <span className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-slate-400">{otherPercent}%</span>
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Other</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'interests' && (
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

        {/* Campaign Ideas (New Section) */}
        <div className="col-span-12 lg:col-span-5 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <Sparkles className="text-primary w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold font-headline text-on-surface">Campaign Ideas</h3>
          </div>
          <div className="space-y-4 flex-1">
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
          <div className="mt-6 p-4 rounded-2xl bg-primary/5 border-l-4 border-primary flex gap-3">
            <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-xs italic text-on-surface-variant">
                "These ideas are generated based on {influencer.name}'s content style and your product DNA."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Audience Map / Global Reach */}
      <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-xl font-bold font-headline text-on-surface">Global Reach</h3>
            <p className="text-sm text-on-surface-variant">Top geographical hotspots for followers</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-primary"></span>
              <span className="text-xs font-bold text-on-surface">Primary</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-primary/30"></span>
              <span className="text-xs font-bold text-on-surface">Secondary</span>
            </div>
          </div>
        </div>
        <div className="h-80 rounded-2xl overflow-hidden relative bg-slate-50 border border-slate-100">
          <img 
            alt="World Map" 
            className="w-full h-full object-cover opacity-20 grayscale" 
            src="https://api.dicebear.com/7.x/shapes/svg?seed=worldmap" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-full h-full">
              {/* Hotspots */}
              <div className="absolute top-[30%] left-[20%] w-8 h-8 bg-primary/40 rounded-full animate-pulse flex items-center justify-center">
                <div className="w-3 h-3 bg-primary rounded-full shadow-[0_0_10px_rgba(0,82,255,0.5)]"></div>
              </div>
              <div className="absolute top-[40%] right-[30%] w-6 h-6 bg-primary/40 rounded-full animate-pulse flex items-center justify-center">
                <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_rgba(0,82,255,0.5)]"></div>
              </div>
              <div className="absolute bottom-[20%] right-[20%] w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-primary/40 rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-6 left-6 p-5 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/50">
            <div className="space-y-3">
              <div className="flex justify-between items-center gap-12">
                <span className="text-xs font-bold text-on-surface">{influencer.location.split(',')[1] || 'United States'}</span>
                <span className="text-xs font-headline font-extrabold text-primary">{40 + (hash % 10)}%</span>
              </div>
              <div className="flex justify-between items-center gap-12">
                <span className="text-xs font-bold text-on-surface">United Kingdom</span>
                <span className="text-xs font-headline font-extrabold text-primary">{15 + (hash % 5)}%</span>
              </div>
              <div className="flex justify-between items-center gap-12">
                <span className="text-xs font-bold text-on-surface">Germany</span>
                <span className="text-xs font-headline font-extrabold text-primary">{10 + (hash % 5)}%</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default MatchReport;
