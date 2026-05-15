export type View = 'dashboard' | 'product-analysis' | 'discovery' | 'match-reports' | 'campaigns' | 'profile' | 'analysis-progress' | 'influencer-analysis';

export interface Influencer {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  platform: 'instagram' | 'tiktok' | 'youtube' | 'twitter';
  followers: string;
  engagement: string;
  synergy: number;
  location: string;
  tags: string[];
  bio?: string;
  roi?: string;
  budgetRange?: string;
  demographics?: {
    gender: { female: number; male: number; other: number };
    interests: string[];
  };
  campaignIdeas?: string[];
}

export interface Campaign {
  id: string;
  influencerName: string;
  influencerAvatar: string;
  productName: string;
  status: 'prospective' | 'negotiation' | 'content' | 'live' | 'completed';
  matchScore: number;
  tags: string[];
  budget?: string;
  progress?: number;
  dueDate?: string;
  roi?: string;
}

export interface AnalysisResult {
  id: string;
  productName: string;
  image: string;
  analyzedAt: string;
  matchPotential: string;
}
