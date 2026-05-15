import React, { useEffect, useState } from 'react';
import { 
  Sparkles, 
  Cpu, 
  Zap, 
  Search, 
  Layers, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AnalysisProgressProps {
  onComplete: () => void;
}

const AnalysisProgress: React.FC<AnalysisProgressProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { label: 'Visual DNA Extraction', icon: Layers, desc: 'Analyzing color palettes, lighting, and composition patterns.' },
    { label: 'Semantic Brand Mapping', icon: Search, iconColor: 'text-blue-400', desc: 'Decoding brand voice, tone, and emotional resonance.' },
    { label: 'Audience Persona Synthesis', icon: Cpu, iconColor: 'text-purple-400', desc: 'Identifying psychographic segments and engagement triggers.' },
    { label: 'Precision Match Generation', icon: Zap, iconColor: 'text-yellow-400', desc: 'Calculating synergy scores across 1.2M+ influencers.' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 1000);
          return 100;
        }
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    if (progress < 25) setCurrentStep(0);
    else if (progress < 50) setCurrentStep(1);
    else if (progress < 75) setCurrentStep(2);
    else setCurrentStep(3);
  }, [progress]);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex items-center justify-center p-8 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20">
          <div className="w-full h-full border border-white/5 rounded-full scale-150"></div>
          <div className="absolute inset-0 border border-white/5 rounded-full scale-125"></div>
          <div className="absolute inset-0 border border-white/5 rounded-full scale-100"></div>
        </div>
      </div>

      <div className="max-w-4xl w-full relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Sparkles className="w-4 h-4" />
            AI Engine Active
          </motion.div>
          <h2 className="text-5xl font-extrabold font-headline text-white tracking-tight mb-4">Decoding Brand DNA</h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">Our neural networks are analyzing your product assets to find the perfect influencer synergy.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {steps.map((step, i) => {
              const isActive = i === currentStep;
              const isCompleted = i < currentStep;
              const Icon = step.icon;
              
              return (
                <motion.div 
                  key={i}
                  animate={{ 
                    opacity: isActive || isCompleted ? 1 : 0.3,
                    x: isActive ? 20 : 0
                  }}
                  className={`flex gap-6 p-6 rounded-3xl transition-all duration-500 ${isActive ? 'bg-white/5 border border-white/10 shadow-2xl' : ''}`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500 ${isActive ? 'bg-primary text-white scale-110' : isCompleted ? 'bg-green-500/20 text-green-400' : 'bg-white/5 text-white/20'}`}>
                    {isCompleted ? <CheckCircle2 className="w-7 h-7" /> : <Icon className="w-7 h-7" />}
                  </div>
                  <div>
                    <h4 className={`text-lg font-bold font-headline mb-1 ${isActive ? 'text-white' : 'text-white/40'}`}>{step.label}</h4>
                    <p className="text-sm text-white/30 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="flex flex-col items-center justify-center">
            <div className="relative w-80 h-80">
              {/* Progress Ring */}
              <svg className="w-full h-full transform -rotate-90">
                <circle className="text-white/5" cx="160" cy="160" fill="transparent" r="140" stroke="currentColor" strokeWidth="4"></circle>
                <motion.circle 
                  className="text-primary" 
                  cx="160" 
                  cy="160" 
                  fill="transparent" 
                  r="140" 
                  stroke="currentColor" 
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="879.6"
                  animate={{ strokeDashoffset: 879.6 - (879.6 * progress) / 100 }}
                  transition={{ duration: 0.1 }}
                ></motion.circle>
              </svg>

              {/* Center Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <motion.span 
                  key={progress}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-7xl font-extrabold font-headline text-white"
                >
                  {progress}%
                </motion.span>
                <span className="text-white/40 text-xs font-bold uppercase tracking-[0.2em] mt-2">Analysis Progress</span>
              </div>

              {/* Decorative Orbits */}
              <div className="absolute inset-0 animate-spin-slow pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_rgba(0,82,255,0.8)]"></div>
              </div>
              <div className="absolute inset-0 animate-spin-reverse-slow pointer-events-none">
                <div className="absolute top-10 left-10 w-2 h-2 bg-blue-400 rounded-full shadow-[0_0_15px_rgba(96,165,250,0.8)]"></div>
              </div>
            </div>

            <div className="mt-12 w-full max-w-xs space-y-4">
              <div className="flex justify-between text-[10px] font-bold text-white/40 uppercase tracking-widest">
                <span>System Status</span>
                <span className="text-green-400">Optimal</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-primary"
                  animate={{ width: `${progress}%` }}
                ></motion.div>
              </div>
              <p className="text-center text-[10px] text-white/20 italic">"Processing 4.2TB of influencer metadata..."</p>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse-slow {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        .animate-spin-reverse-slow {
          animation: spin-reverse-slow 12s linear infinite;
        }
      `}} />
    </div>
  );
};

export default AnalysisProgress;
