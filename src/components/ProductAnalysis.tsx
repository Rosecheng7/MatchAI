import React, { useState, useRef } from 'react';
import { 
  Upload, 
  FileText, 
  Plus, 
  ChevronRight, 
  Sparkles, 
  Clock, 
  CheckCircle2,
  Image as ImageIcon,
  X
} from 'lucide-react';
import { motion } from 'motion/react';
import { MOCK_ANALYSIS_HISTORY, MOCK_INFLUENCERS } from '../constants';
import { analyzeAndMatchProduct } from '../services/geminiService';
import { Influencer } from '../types';

interface ProductAnalysisProps {
  onStartAnalysis: (results: Influencer[], error?: string) => void;
}

const FilePreviewItem: React.FC<{ file: File; onRemove: () => void }> = ({ file, onRemove }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  React.useEffect(() => {
    if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [file]);

  return (
    <div className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 group">
      {file.type.startsWith('image/') && previewUrl ? (
        <img 
          src={previewUrl} 
          alt="Preview" 
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-slate-100 flex items-center justify-center">
          <FileText className="text-slate-400 w-6 h-6" />
        </div>
      )}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
      >
        <X className="w-3 h-3" />
      </button>
      <div className="absolute bottom-0 left-0 right-0 bg-black/40 text-[8px] text-white px-1 py-0.5 truncate opacity-0 group-hover:opacity-100 transition-opacity">
        {file.name}
      </div>
    </div>
  );
};

const ProductAnalysis: React.FC<ProductAnalysisProps> = ({ onStartAnalysis }) => {
  const [productName, setProductName] = useState('');
  const [targetAudience, setTargetAudience] = useState('Gen Z Tech Enthusiasts');
  const [budget, setBudget] = useState('mid');
  const [description, setDescription] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const compressImage = (file: File, maxWidth = 384, maxHeight = 384, quality = 0.6): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > maxWidth) {
              height *= maxWidth / width;
              width = maxWidth;
            }
          } else {
            if (height > maxHeight) {
              width *= maxHeight / height;
              height = maxHeight;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = reject;
      };
      reader.onerror = reject;
    });
  };

  const handleAnalyze = async () => {
    if (!isFormValid) return;
    
    // Check if API key is missing in a shared environment
    const currentKey = process.env.GEMINI_API_KEY || (process.env as any).API_KEY;
    if (!currentKey && (window as any).aistudio) {
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await (window as any).aistudio.openSelectKey();
        // After opening, we assume success as per instructions
      }
    }

    setIsAnalyzing(true);
    setAnalysisError(null);
    try {
      let base64Image = undefined;
      const imageFile = uploadedFiles.find(f => f.type.startsWith('image/'));
      if (imageFile) {
        // Compress image before sending to AI
        base64Image = await compressImage(imageFile);
      }

      const budgetLabel = budget === 'low' ? '< $5k' : budget === 'mid' ? '$5k - $20k' : '> $20k';
      const matches = await analyzeAndMatchProduct(productName, description, budgetLabel, base64Image);
      
      if (!matches || matches.length === 0) {
        throw new Error("AI found no suitable matches. Falling back to default influencers.");
      }

      // Map the match results back to the full influencer objects from our pool
      const matchedInfluencers: Influencer[] = matches.map(match => {
        const influencer = MOCK_INFLUENCERS.find(inf => inf.id === match.influencerId);
        if (influencer) {
          return {
            ...influencer,
            synergy: match.synergyScore > 1 ? Math.round(match.synergyScore) : Math.round(match.synergyScore * 100),
            bio: match.reasoning, // Use AI reasoning as the bio for this match
            campaignIdeas: match.campaignIdeas
          };
        }
        return null;
      }).filter(inf => inf !== null) as Influencer[];

      if (matchedInfluencers.length === 0) {
        throw new Error("AI matches could not be mapped to our database. Falling back to default influencers.");
      }

      onStartAnalysis(matchedInfluencers);
    } catch (error: any) {
      console.error("Analysis failed:", error);
      
      let errorMessage = error?.message || "AI Analysis failed. Showing default matches.";
      if (error?.message?.includes('Requested entity was not found') && (window as any).aistudio) {
        await (window as any).aistudio.openSelectKey();
        errorMessage = "Please select a Gemini API key to enable AI matching.";
      } else if (error?.message?.includes('timed out')) {
        errorMessage = `AI Analysis timed out (${error.message}). Showing default matches.`;
      } else if (error?.message?.includes('API key')) {
        errorMessage = "Gemini API key is missing or invalid. Please check your settings.";
      }

      setAnalysisError(errorMessage);
      // Fallback to mock behavior if AI fails or key is missing
      onStartAnalysis(MOCK_INFLUENCERS.slice(0, 3), errorMessage);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files);
      setUploadedFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setUploadedFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const isFormValid = productName.trim() !== '' && targetAudience.trim() !== '' && uploadedFiles.length > 0;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-5xl mx-auto space-y-10"
    >
      <header className="text-center max-w-2xl mx-auto">
        <h2 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface">Product DNA Analysis</h2>
        <p className="text-on-surface-variant mt-3 text-lg">Upload your product assets and let our AI decode your brand's unique signature for perfect matching.</p>
      </header>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-7 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-8">
            <div className="space-y-4">
              <label className="text-sm font-bold font-headline text-on-surface uppercase tracking-wider">Product Assets</label>
              <div 
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer group relative ${
                  isDragging 
                    ? 'border-primary bg-primary/5 scale-[1.01] ring-4 ring-primary/10' 
                    : 'border-slate-200 bg-slate-50/50 hover:border-primary/40 hover:bg-slate-50'
                }`}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileSelect} 
                  className="hidden" 
                  multiple 
                  accept="image/*,video/*"
                />
                <div className={`w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4 transition-transform ${isDragging ? 'scale-110 rotate-3' : 'group-hover:scale-110'}`}>
                  <Upload className={`w-8 h-8 transition-colors ${isDragging ? 'text-primary' : 'text-slate-400 group-hover:text-primary'}`} />
                </div>
                <h4 className="text-lg font-bold font-headline text-on-surface">
                  {isDragging ? 'Drop to upload' : 'Drag & drop product images'}
                </h4>
                <p className="text-sm text-on-surface-variant mt-1">Supports JPG, PNG, and MP4 (Max 50MB)</p>
                <div className="mt-6 inline-flex px-6 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-on-surface bg-white group-hover:border-primary/40 transition-colors">
                  Browse Files
                </div>
              </div>

              {uploadedFiles.length > 0 && (
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-4 mt-4">
                  {uploadedFiles.map((file, index) => (
                    <FilePreviewItem 
                      key={`${file.name}-${index}`} 
                      file={file} 
                      onRemove={() => removeFile(index)} 
                    />
                  ))}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    className="aspect-square rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 hover:border-primary/40 hover:text-primary transition-all bg-slate-50/50"
                  >
                    <Plus className="w-6 h-6" />
                    <span className="text-[10px] font-bold uppercase mt-1">Add</span>
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold font-headline text-on-surface uppercase tracking-wider">Product Name</label>
                <input 
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="e.g. Zenith Sport Watch"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm"
                  type="text"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold font-headline text-on-surface uppercase tracking-wider">Target Audience</label>
                <div className="relative">
                  <input 
                    list="audience-suggestions"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    placeholder="e.g. Gen Z Tech Enthusiasts"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm"
                  />
                  <datalist id="audience-suggestions">
                    <option value="Gen Z Tech Enthusiasts" />
                    <option value="Luxury Lifestyle" />
                    <option value="Outdoor Adventurers" />
                    <option value="Professional Athletes" />
                    <option value="Eco-conscious Parents" />
                    <option value="Urban Professionals" />
                  </datalist>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold font-headline text-on-surface uppercase tracking-wider">Campaign Budget Range</label>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { id: 'low', label: 'Budget', range: '< $5k' },
                  { id: 'mid', label: 'Standard', range: '$5k - $20k' },
                  { id: 'high', label: 'Premium', range: '> $20k' }
                ].map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setBudget(b.id)}
                    className={`p-4 rounded-2xl border-2 transition-all text-left group ${
                      budget === b.id 
                        ? 'border-primary bg-primary/5 ring-4 ring-primary/10' 
                        : 'border-slate-100 bg-slate-50 hover:border-slate-200'
                    }`}
                  >
                    <p className={`text-[10px] uppercase font-bold tracking-widest mb-1 ${budget === b.id ? 'text-primary' : 'text-slate-400'}`}>
                      {b.label}
                    </p>
                    <p className={`text-sm font-bold ${budget === b.id ? 'text-on-surface' : 'text-slate-600'}`}>
                      {b.range}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold font-headline text-on-surface uppercase tracking-wider">Product Description & Key Features</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the core value proposition, aesthetic, and unique selling points..."
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm min-h-[120px]"
              />
            </div>

            {analysisError && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium flex items-center gap-2">
                <X className="w-4 h-4" />
                {analysisError}
              </div>
            )}

            <button 
              onClick={handleAnalyze}
              disabled={!isFormValid || isAnalyzing}
              className={`w-full py-4 rounded-2xl font-bold font-headline flex items-center justify-center gap-3 shadow-xl transition-all ${
                isFormValid && !isAnalyzing
                  ? 'primary-gradient text-white shadow-primary/20 hover:opacity-95' 
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Sparkles className={`w-5 h-5 ${isAnalyzing ? 'animate-spin' : ''}`} />
              {isAnalyzing ? 'Decoding Brand DNA...' : 'Analyze Product DNA'}
            </button>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 space-y-6">
          <div className="bg-white text-on-surface p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                  <Clock className="text-primary w-5 h-5" />
                </div>
                <h4 className="text-xl font-bold font-headline">Recently Analyzed</h4>
              </div>
              
              <div className="space-y-6">
                {MOCK_ANALYSIS_HISTORY.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 overflow-hidden flex-shrink-0 shadow-sm">
                      <img 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform" 
                        src={item.image} 
                        alt={item.productName} 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1">
                      <h5 className="font-bold text-sm">{item.productName}</h5>
                      <p className="text-xs text-on-surface-variant">{item.analyzedAt}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-primary font-bold text-sm">{item.matchPotential}</span>
                      <p className="text-[10px] uppercase tracking-tighter text-on-surface-variant font-bold">Potential</p>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-8 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
                View Full Analysis History
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="text-lg font-bold font-headline text-on-surface mb-6">Analysis Capabilities</h4>
            <div className="space-y-4">
              {[
                { label: 'Visual Aesthetic Decoding', desc: 'Colors, lighting, and composition style.' },
                { label: 'Brand Voice Extraction', desc: 'Tone, vocabulary, and emotional resonance.' },
                { label: 'Audience Persona Mapping', desc: 'Psychographic and demographic alignment.' },
                { label: 'Competitor Positioning', desc: 'Market gap and differentiation analysis.' }
              ].map((cap, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1">
                    <CheckCircle2 className="text-primary w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-on-surface">{cap.label}</h5>
                    <p className="text-xs text-on-surface-variant">{cap.desc}</p>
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

export default ProductAnalysis;
