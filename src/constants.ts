import { Influencer, Campaign, AnalysisResult } from './types';

export const MOCK_INFLUENCERS: Influencer[] = [
  {
    id: '1',
    name: 'Elena Vance',
    handle: '@elenav_tech',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Elena&backgroundColor=f2d3b1',
    platform: 'instagram',
    followers: '842K',
    engagement: '4.2%',
    synergy: 94,
    location: 'Los Angeles, USA',
    tags: ['Tech Reviewer', 'Luxury Travel', 'Sustainable Tech', 'Tech'],
    bio: "Elena's content strategy aligns precisely with your product's 'Sustainable Luxury' positioning.",
    roi: '3.5x',
    budgetRange: '$5k - $10k',
    demographics: {
      gender: { female: 65, male: 30, other: 5 },
      interests: ['Sustainable Tech', 'Luxury Travel', 'Minimalist Design', 'Eco-friendly Living']
    },
    campaignIdeas: [
      'Unboxing and deep dive into the product\'s sustainable materials.',
      'A "Day in the Life" featuring the product in a luxury travel setting.',
      'Comparison video highlighting the product\'s eco-credentials vs competitors.'
    ]
  },
  {
    id: '2',
    name: 'Julian Marcus',
    handle: '@j.marcus_living',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Julian&backgroundColor=f2d3b1',
    platform: 'tiktok',
    followers: '2.1M',
    engagement: '6.8%',
    synergy: 88,
    location: 'New York, USA',
    tags: ['Lifestyle', 'Minimalism', 'Home Decor'],
    budgetRange: '$10k - $25k',
    demographics: {
      gender: { female: 75, male: 20, other: 5 },
      interests: ['Home Organization', 'Minimalist Decor', 'Sustainable Living', 'Urban Lifestyle']
    },
    campaignIdeas: [
      'A room makeover featuring your product as a central minimalist piece.',
      'A "What\'s in my bag" video showcasing the product\'s utility.',
      'A series of short TikToks on how the product simplifies daily life.'
    ]
  },
  {
    id: '3',
    name: 'Sophia Chen',
    handle: '@sophia_style',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Sophia&backgroundColor=f2d3b1',
    platform: 'youtube',
    followers: '125K',
    engagement: '12.4%',
    synergy: 91,
    location: 'London, UK',
    tags: ['Fashion', 'Beauty', 'Lifestyle'],
    budgetRange: '$2k - $8k',
    demographics: {
      gender: { female: 85, male: 10, other: 5 },
      interests: ['High Fashion', 'Skincare Routines', 'London Lifestyle', 'Sustainable Beauty']
    },
    campaignIdeas: [
      'A "Get Ready With Me" (GRWM) video using the product.',
      'A fashion lookbook featuring the product as a key accessory.',
      'A YouTube vlog exploring London fashion spots with the product.'
    ]
  },
  {
    id: '4',
    name: 'Marcus Thorne',
    handle: '@m.thorne_views',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Marcus&backgroundColor=f2d3b1',
    platform: 'instagram',
    followers: '432K',
    engagement: '3.1%',
    synergy: 76,
    location: 'Vancouver, Canada',
    tags: ['Travel', 'Photography', 'Adventure'],
    budgetRange: '$3k - $7k',
    demographics: {
      gender: { female: 45, male: 50, other: 5 },
      interests: ['Outdoor Photography', 'Hiking Gear', 'Canadian Landscapes', 'Adventure Travel']
    },
    campaignIdeas: [
      'A photography masterclass using the product in a rugged outdoor setting.',
      'A cinematic travel vlog showcasing the product\'s durability.',
      'A photo series on Instagram highlighting the product\'s aesthetic in nature.'
    ]
  },
  {
    id: '5',
    name: 'David Park',
    handle: '@dpark_fitness',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=David&backgroundColor=f2d3b1',
    platform: 'instagram',
    followers: '56k',
    engagement: '9.2%',
    synergy: 82,
    location: 'Seoul, Korea',
    tags: ['Fitness', 'Health', 'Sports'],
    budgetRange: '$1k - $4k',
    demographics: {
      gender: { female: 40, male: 55, other: 5 },
      interests: ['K-Fitness', 'Healthy Eating', 'Home Workouts', 'Sports Tech']
    },
    campaignIdeas: [
      'A workout routine video incorporating the product.',
      'A review of the product\'s health benefits and performance.',
      'A "What I eat in a day" video featuring the product as a health aid.'
    ]
  },
  {
    id: '6',
    name: 'Chloe Zhang',
    handle: '@chloe_eco',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Chloe&backgroundColor=f2d3b1',
    platform: 'instagram',
    followers: '215K',
    engagement: '5.4%',
    synergy: 85,
    location: 'San Francisco, USA',
    tags: ['Sustainability', 'Organic Living'],
    bio: "Chloe focuses on zero-waste living and ethical consumerism, perfect for eco-friendly brands.",
    budgetRange: '$2k - $6k',
    demographics: {
      gender: { female: 80, male: 15, other: 5 },
      interests: ['Zero Waste', 'Sustainable Fashion', 'Organic Gardening', 'Ethical Living']
    },
    campaignIdeas: [
      'A "Sustainable Home" tour featuring the product.',
      'A DIY video on how the product helps reduce waste.',
      'A blog post on ethical consumerism with the product as a prime example.'
    ]
  },
  {
    id: '7',
    name: 'Alex Rivera',
    handle: '@arivera_gaming',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Alex&backgroundColor=f2d3b1',
    platform: 'youtube',
    followers: '1.2M',
    engagement: '8.1%',
    synergy: 79,
    location: 'Austin, USA',
    tags: ['Gaming', 'PC Building', 'Tech'],
    bio: "Alex is a leading voice in the gaming community, known for high-end PC builds and hardware reviews.",
    budgetRange: '$15k - $40k',
    demographics: {
      gender: { female: 20, male: 75, other: 5 },
      interests: ['PC Gaming', 'Hardware Reviews', 'E-Sports', 'Streaming Setup']
    },
    campaignIdeas: [
      'A high-end PC build video featuring the product.',
      'A live stream on Twitch showcasing the product\'s performance.',
      'A YouTube review of the product\'s impact on gaming experience.'
    ]
  },
  {
    id: '8',
    name: 'Maya Patel',
    handle: '@mayas_kitchen',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Maya&backgroundColor=f2d3b1',
    platform: 'tiktok',
    followers: '540K',
    engagement: '11.2%',
    synergy: 92,
    location: 'Mumbai, India',
    tags: ['Food', 'Vegan Cooking', 'Wellness'],
    bio: "Maya's quick and healthy vegan recipes have a massive, highly engaged global audience.",
    budgetRange: '$500 - $2k',
    demographics: {
      gender: { female: 70, male: 25, other: 5 },
      interests: ['Vegan Recipes', 'Indian Cuisine', 'Healthy Living', 'Wellness Tips']
    },
    campaignIdeas: [
      'A quick recipe video using the product.',
      'A "What I eat in a day" video featuring the product.',
      'A wellness blog post on the benefits of the product.'
    ]
  },
  {
    id: '9',
    name: 'Liam O\'Connor',
    handle: '@liam_outdoors',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Liam&backgroundColor=f2d3b1',
    platform: 'instagram',
    followers: '89K',
    engagement: '7.5%',
    synergy: 81,
    location: 'Dublin, Ireland',
    tags: ['Adventure', 'Camping', 'Nature'],
    bio: "Liam documents rugged outdoor adventures and gear testing in extreme conditions.",
    budgetRange: '$2k - $5k',
    demographics: {
      gender: { female: 30, male: 65, other: 5 },
      interests: ['Camping Gear', 'Hiking Trails', 'Irish Outdoors', 'Nature Photography']
    },
    campaignIdeas: [
      'A camping vlog featuring the product in a rugged setting.',
      'A review of the product\'s performance in extreme weather.',
      'A series of Instagram posts on outdoor gear essentials.'
    ]
  },
  {
    id: '10',
    name: 'Sarah Jenkins',
    handle: '@sarah_j_art',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Sarah&backgroundColor=f2d3b1',
    platform: 'instagram',
    followers: '312K',
    engagement: '6.2%',
    synergy: 88,
    location: 'Berlin, Germany',
    tags: ['Digital Art', 'Design', 'Creativity'],
    bio: "Sarah is a digital illustrator who shares her creative process and design tips with a global community.",
    budgetRange: '$4k - $12k',
    demographics: {
      gender: { female: 60, male: 35, other: 5 },
      interests: ['Digital Illustration', 'Creative Process', 'Berlin Art Scene', 'Design Tips']
    },
    campaignIdeas: [
      'A time-lapse video of a digital art piece using the product.',
      'A design tutorial featuring the product as a creative tool.',
      'A series of Instagram posts on the creative process with the product.'
    ]
  },
  {
    id: '11',
    name: 'Tom Wilson',
    handle: '@tom_fit_pro',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Tom&backgroundColor=f2d3b1',
    platform: 'youtube',
    followers: '45K',
    engagement: '15.2%',
    synergy: 85,
    location: 'Sydney, Australia',
    tags: ['Sports', 'Fitness', 'Bodybuilding'],
    bio: "Tom is a professional athlete and fitness coach who creates high-intensity workout videos.",
    budgetRange: '$5k - $15k',
    demographics: {
      gender: { female: 25, male: 70, other: 5 },
      interests: ['Bodybuilding', 'Fitness Coaching', 'Australian Sports', 'Workout Routines']
    },
    campaignIdeas: [
      'A high-intensity workout video incorporating the product.',
      'A fitness coaching session featuring the product.',
      'A series of Instagram posts on sports performance with the product.'
    ]
  },
  {
    id: '12',
    name: 'Emily Rose',
    handle: '@emily_rose_fashion',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Emily&backgroundColor=f2d3b1',
    platform: 'tiktok',
    followers: '1.5M',
    engagement: '8.4%',
    synergy: 90,
    location: 'Paris, France',
    tags: ['Fashion', 'Luxury', 'Modeling'],
    bio: "Emily is a high-fashion model who shares behind-the-scenes content from runway shows and luxury brand shoots.",
    budgetRange: '$20k - $50k',
    demographics: {
      gender: { female: 90, male: 5, other: 5 },
      interests: ['High Fashion', 'Luxury Brands', 'Parisian Lifestyle', 'Modeling Tips']
    },
    campaignIdeas: [
      'A behind-the-scenes video from a luxury brand shoot with the product.',
      'A Parisian lifestyle vlog featuring the product.',
      'A series of Instagram posts on high fashion with the product.'
    ]
  },
  {
    id: '13',
    name: 'Daniel Kim',
    handle: '@dk_tech_daily',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Daniel&backgroundColor=f2d3b1',
    platform: 'instagram',
    followers: '250K',
    engagement: '4.8%',
    synergy: 82,
    location: 'Seoul, South Korea',
    tags: ['Tech', 'Gadgets', 'Productivity'],
    bio: "Daniel reviews the latest tech gadgets and shares productivity tips for urban professionals.",
    budgetRange: '$3k - $8k',
    demographics: {
      gender: { female: 35, male: 60, other: 5 },
      interests: ['Tech Gadgets', 'Productivity Tips', 'Urban Lifestyle', 'Korean Tech']
    },
    campaignIdeas: [
      'A tech gadget review video featuring the product.',
      'A productivity tips vlog incorporating the product.',
      'A series of Instagram posts on urban lifestyle with the product.'
    ]
  },
  {
    id: '14',
    name: 'Leo Vance',
    handle: '@leo_thewall',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Leo&backgroundColor=f2d3b1',
    platform: 'instagram',
    followers: '1.8M',
    engagement: '5.2%',
    synergy: 89,
    location: 'Madrid, Spain',
    tags: ['Soccer', 'Sports', 'Goalkeeper'],
    bio: "Professional goalkeeper sharing training drills, match highlights, and athletic lifestyle content.",
    budgetRange: '$25k - $60k',
    demographics: {
      gender: { female: 20, male: 75, other: 5 },
      interests: ['Soccer Drills', 'Goalkeeper Training', 'European Football', 'Athletic Gear']
    },
    campaignIdeas: [
      'A "Match Day" vlog featuring the product in a high-stakes environment.',
      'A training session video showcasing the product\'s performance under pressure.',
      'A series of Instagram reels on athletic recovery with the product.'
    ]
  },
  {
    id: '15',
    name: 'Sienna Kim',
    handle: '@sienna_flow',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Sienna&backgroundColor=f2d3b1',
    platform: 'tiktok',
    followers: '850K',
    engagement: '9.8%',
    synergy: 94,
    location: 'Vancouver, Canada',
    tags: ['Yoga', 'Wellness', 'Mindfulness'],
    bio: "Certified yoga instructor focusing on mobility, mental health, and sustainable wellness practices.",
    budgetRange: '$8k - $20k',
    demographics: {
      gender: { female: 85, male: 10, other: 5 },
      interests: ['Yoga Mobility', 'Mental Health', 'Sustainable Wellness', 'Mindful Living']
    },
    campaignIdeas: [
      'A 15-minute morning yoga flow incorporating the product.',
      'A "Mindful Minute" series on TikTok featuring the product.',
      'A wellness vlog on the importance of recovery and self-care with the product.'
    ]
  },
  {
    id: '16',
    name: 'Jax Reed',
    handle: '@jax_nitro',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Jax&backgroundColor=f2d3b1',
    platform: 'youtube',
    followers: '420K',
    engagement: '7.4%',
    synergy: 82,
    location: 'Denver, USA',
    tags: ['Extreme Sports', 'MTB', 'Adventure'],
    bio: "Professional MTB rider and extreme sports enthusiast documenting downhill races and mountain adventures.",
    budgetRange: '$12k - $30k',
    demographics: {
      gender: { female: 15, male: 80, other: 5 },
      interests: ['Downhill MTB', 'Mountain Biking', 'Extreme Sports', 'Outdoor Adventure']
    },
    campaignIdeas: [
      'A cinematic downhill MTB edit featuring the product.',
      'A "Gear Check" video highlighting the product\'s durability in extreme conditions.',
      'A YouTube vlog exploring mountain trails with the product.'
    ]
  },
  {
    id: '17',
    name: 'Elena Petrov',
    handle: '@elena_ace',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=ElenaPetrov&backgroundColor=f2d3b1',
    platform: 'instagram',
    followers: '650K',
    engagement: '4.5%',
    synergy: 91,
    location: 'Nice, France',
    tags: ['Tennis', 'Sports', 'Athleisure'],
    bio: "Professional tennis player sharing court-side fashion, training routines, and life on the tour.",
    budgetRange: '$15k - $35k',
    demographics: {
      gender: { female: 70, male: 25, other: 5 },
      interests: ['Tennis Training', 'Athleisure Fashion', 'Professional Sports', 'European Lifestyle']
    },
    campaignIdeas: [
      'A "Court-Side Style" lookbook featuring the product.',
      'A tennis training vlog incorporating the product.',
      'A series of Instagram posts on professional sports life with the product.'
    ]
  },
  {
    id: '18',
    name: 'Marcus Jordan',
    handle: '@marcus_hoops',
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=MarcusJordan&backgroundColor=f2d3b1',
    platform: 'tiktok',
    followers: '2.5M',
    engagement: '11.2%',
    synergy: 87,
    location: 'Chicago, USA',
    tags: ['Basketball', 'Streetball', 'Sneakers'],
    bio: "Streetball legend and sneakerhead sharing highlight reels, trick shots, and urban basketball culture.",
    budgetRange: '$20k - $45k',
    demographics: {
      gender: { female: 30, male: 65, other: 5 },
      interests: ['Streetball Highlights', 'Sneaker Culture', 'Urban Basketball', 'Basketball Trick Shots']
    },
    campaignIdeas: [
      'A "Trick Shot" challenge on TikTok featuring the product.',
      'A "Sneaker Check" video highlighting the product\'s urban aesthetic.',
      'A streetball highlight reel incorporating the product.'
    ]
  }
];

export const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: 'c1',
    influencerName: 'Elena Rossi',
    influencerAvatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=ElenaRossi&backgroundColor=f2d3b1',
    productName: 'GlowSense Smart Mirror',
    status: 'prospective',
    matchScore: 98,
    tags: ['Beauty & Tech']
  },
  {
    id: 'c2',
    influencerName: 'Marcus Thorne',
    influencerAvatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Marcus&backgroundColor=f2d3b1',
    productName: 'IronGrip Pro X',
    status: 'prospective',
    matchScore: 92,
    tags: ['Ultra Fitness']
  },
  {
    id: 'c3',
    influencerName: 'Sarah Jenkins',
    influencerAvatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Sarah&backgroundColor=f2d3b1',
    productName: 'Zenith Travel Series',
    status: 'negotiation',
    matchScore: 95,
    tags: ['LifeStyle Curator'],
    budget: '$12k / Post'
  },
  {
    id: 'c4',
    influencerName: 'David Chen',
    influencerAvatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=DavidChen&backgroundColor=f2d3b1',
    productName: 'PixelBeam Projector',
    status: 'content',
    matchScore: 89,
    tags: ['Gadget Reviews'],
    progress: 45,
    dueDate: '2d'
  },
  {
    id: 'c5',
    influencerName: 'Chloe Zhang',
    influencerAvatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Chloe&backgroundColor=f2d3b1',
    productName: 'Organic Cotton Tee',
    status: 'live',
    matchScore: 94,
    tags: ['Eco Fashion']
  }
];

export const MOCK_ANALYSIS_HISTORY: AnalysisResult[] = [
  {
    id: 'a1',
    productName: 'Glow Restore Serum',
    image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Alex&backgroundColor=f2d3b1',
    analyzedAt: '2h ago',
    matchPotential: '98%'
  },
  {
    id: 'a2',
    productName: 'Vantage Sport Watch',
    image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Sarah&backgroundColor=f2d3b1',
    analyzedAt: 'yesterday',
    matchPotential: '84%'
  },
  {
    id: 'a3',
    productName: 'Sprint-X Runners',
    image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Julian&backgroundColor=f2d3b1',
    analyzedAt: '3d ago',
    matchPotential: '92%'
  }
];
