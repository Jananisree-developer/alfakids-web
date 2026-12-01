export const currentUser = {
  name: "Alex Rivera",
  handle: "alex_vibe",
  avatar: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=150&auto=format&fit=crop&q=80",
  cover: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&auto=format&fit=crop&q=80",
  level: 12,
  xpCurrent: 820,
  xpMax: 1200,
  streakCount: 12,
  pointsTotal: 3450,
  videosCount: 47,
  friendsCount: 284,
  stats: {
    challengesAccepted: 56,
    videosUploaded: 43,
    streaksCompleted: 12,
    reelsPosted: 78,
    maxViews: "56.2K"
  }
};

export const challengesData = [
  {
    id: "challenge-1",
    title: "Sunrise Dance 🌅",
    type: "Public",
    description: "Show us your best sunrise dance move! Wake up early, get active, and capture the morning light while showing your creativity, vibes, and fun.",
    rewardPoints: 200,
    joinedCount: 2300,
    endsIn: "12h 45m",
    image: "https://images.unsplash.com/photo-1545601445-4d6a0a051a3a?w=600&auto=format&fit=crop&q=80",
    creator: {
      name: "AlfaKidz Official",
      avatar: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=100&auto=format&fit=crop&q=80"
    },
    tags: ["Dance", "Active", "Morning"],
    rules: [
      "Record your video in natural morning light if possible.",
      "Your dance should be at least 15 seconds long.",
      "Keep it positive, energetic, and fun!",
      "Make sure you confirm this is your own work before submitting."
    ],
    prizeAmount: "$100 Gift Card"
  },
  {
    id: "challenge-2",
    title: "Art Explosion 🎨",
    type: "Prize Winning",
    description: "Unleash the artist in you and color the world! Create the most colorful, creative artwork you can - painting, drawing, or digital art.",
    rewardPoints: 500,
    joinedCount: 982,
    endsIn: "5h left",
    image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=600&auto=format&fit=crop&q=80",
    creator: {
      name: "Samsung Partner",
      avatar: "https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=100&auto=format&fit=crop&q=80"
    },
    tags: ["Art", "Drawing", "Creative"],
    rules: [
      "Use any medium of art (painting, markers, color pencils, digital).",
      "Show a speed-lapse of your creation or the final piece with your explanation.",
      "Explain the inspiration behind your colors.",
      "Original work only!"
    ],
    prizeAmount: "Galaxy Tab S9 FE+"
  },
  {
    id: "challenge-3",
    title: "Sing It Loud 🎤",
    type: "Public",
    description: "Pick your favorite song and sing it like a superstar! Show us your vocal range or just lip sync with amazing facial expressions.",
    rewardPoints: 150,
    joinedCount: 654,
    endsIn: "1d left",
    image: "https://images.unsplash.com/photo-1472457897821-70d3819a0e24?w=600&auto=format&fit=crop&q=80",
    creator: {
      name: "Music Hub",
      avatar: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=100&auto=format&fit=crop&q=80"
    },
    tags: ["Music", "Singing", "Performance"],
    rules: [
      "Sing solo or with friends/family.",
      "Clear audio is preferred.",
      "Max duration: 60 seconds."
    ],
    prizeAmount: "Bluetooth Karaoke Mic"
  },
  {
    id: "challenge-4",
    title: "Freestyle Football ⚽",
    type: "Public",
    description: "Show off your soccer juggling and cool freestyle football tricks! Let's see how long you can keep the ball in the air.",
    rewardPoints: 250,
    joinedCount: 1800,
    endsIn: "2d left",
    image: "https://images.unsplash.com/photo-1508847154043-be12a3b4dca9?w=600&auto=format&fit=crop&q=80",
    creator: {
      name: "Sports Hub",
      avatar: "https://images.unsplash.com/photo-1602030028438-4cf153cabb9e?w=100&auto=format&fit=crop&q=80"
    },
    tags: ["Sports", "Soccer", "Active"],
    rules: [
      "No hands allowed!",
      "Include at least one trick (around the world, neck stall, etc.).",
      "Safe environment only."
    ]
  },
  {
    id: "challenge-5",
    title: "Science Magic 🧪",
    type: "Public",
    description: "Perform a safe and mind-blowing science experiment at home. Explain the science behind the magic to earn extra XP!",
    rewardPoints: 300,
    joinedCount: 942,
    endsIn: "3d left",
    image: "https://images.unsplash.com/photo-1615220368123-9bb8faa42216?w=600&auto=format&fit=crop&q=80",
    creator: {
      name: "STEM Wizards",
      avatar: "https://images.unsplash.com/photo-1596495578065-6e0763fa1141?w=100&auto=format&fit=crop&q=80"
    },
    tags: ["Science", "STEM", "Learning"],
    rules: [
      "Parental supervision is highly recommended.",
      "Explain the chemical or physical reaction in simple words.",
      "No hazardous materials."
    ],
    prizeAmount: "Ultimate Chemistry Set"
  }
];

export const submissionsData = [
  {
    id: "sub-1",
    challengeId: "challenge-1",
    challengeName: "Sunrise Dance",
    title: "Nailed the #SunriseDance challenge! 🌅✨",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-girl-dancing-happy-in-a-park-40121-large.mp4",
    imageUrl: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=600&auto=format&fit=crop&q=80",
    description: "Woke up early and gave my best moves! Who is with me? 🏃‍♀️💨",
    creator: {
      name: "Zara K.",
      avatar: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80",
      handle: "@zara_dances"
    },
    likes: 2300,
    comments: 87,
    shares: 126,
    views: "12.5K",
    timestamp: "2h ago"
  },
  {
    id: "sub-2",
    challengeId: "challenge-4",
    challengeName: "Skate Freestyle",
    title: "Skate life! 🛹✨",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-boy-skating-on-a-paved-ramp-44163-large.mp4",
    imageUrl: "https://images.unsplash.com/photo-1547447134-cd3f5c716030?w=600&auto=format&fit=crop&q=80",
    description: "Nothing feels better than landing a new trick! 🔥",
    creator: {
      name: "Leo M.",
      avatar: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=150&auto=format&fit=crop&q=80",
      handle: "@leo_tricks"
    },
    likes: 1800,
    comments: 64,
    shares: 98,
    views: "9.3K",
    timestamp: "5h ago"
  },
  {
    id: "sub-3",
    challengeId: "challenge-3",
    challengeName: "Sing It Loud",
    title: "Feel the beat! 🎶💜",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-little-girl-singing-into-a-microphone-43152-large.mp4",
    imageUrl: "https://images.unsplash.com/photo-1472457897821-70d3819a0e24?w=600&auto=format&fit=crop&q=80",
    description: "Music is my happy place! Hope you like it! 🎤😊",
    creator: {
      name: "Mia T.",
      avatar: "https://images.unsplash.com/photo-1596495578065-6e0763fa1141?w=150&auto=format&fit=crop&q=80",
      handle: "@mia_creates"
    },
    likes: 3100,
    comments: 112,
    shares: 210,
    views: "15.7K",
    timestamp: "8h ago"
  },
  {
    id: "sub-4",
    challengeId: "challenge-2",
    challengeName: "Art Explosion",
    title: "Abstract canvas art piece 🎨",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-hand-painting-on-a-canvas-with-oil-paints-40539-large.mp4",
    imageUrl: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=600&auto=format&fit=crop&q=80",
    description: "Splattering paint is super relaxing! What colors should I use next? 🌈",
    creator: {
      name: "Priya S.",
      avatar: "https://images.unsplash.com/photo-1602030028438-4cf153cabb9e?w=150&auto=format&fit=crop&q=80",
      handle: "@priya_sings"
    },
    likes: 1200,
    comments: 42,
    shares: 55,
    views: "4.8K",
    timestamp: "1d ago"
  }
];

export const friendsData = [
  {
    id: "friend-1",
    name: "Zara K.",
    handle: "zara_dances",
    avatar: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80",
    pts: 12450,
    status: "Challenge"
  },
  {
    id: "friend-2",
    name: "Leo M.",
    handle: "leo_tricks",
    avatar: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=150&auto=format&fit=crop&q=80",
    pts: 10230,
    status: "Sent"
  },
  {
    id: "friend-3",
    name: "Mia T.",
    handle: "mia_creates",
    avatar: "https://images.unsplash.com/photo-1596495578065-6e0763fa1141?w=150&auto=format&fit=crop&q=80",
    pts: 8910,
    status: "Challenge"
  },
  {
    id: "friend-4",
    name: "Kai B.",
    handle: "kai_sports",
    avatar: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80",
    pts: 7540,
    status: "Challenge"
  },
  {
    id: "friend-5",
    name: "Priya S.",
    handle: "priya_sings",
    avatar: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=150&auto=format&fit=crop&q=80",
    pts: 6890,
    status: "Sent"
  },
  {
    id: "friend-6",
    name: "Sam J.",
    handle: "sam_jumps",
    avatar: "https://images.unsplash.com/photo-1602030028438-4cf153cabb9e?w=150&auto=format&fit=crop&q=80",
    pts: 6210,
    status: "Challenge"
  }
];

export const dailyTasksData = [
  { id: "task-1", title: "Watch 3 Reels", progress: 2, total: 3, reward: 10 },
  { id: "task-2", title: "Post a Reel", progress: 0, total: 1, reward: 20 },
  { id: "task-3", title: "Comment on 5 Reels", progress: 3, total: 5, reward: 15 }
];

export const leaderboardUsers = [
  { rank: 1, name: "Zara K.", avatar: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80", pts: 12450 },
  { rank: 2, name: "Leo M.", avatar: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=150&auto=format&fit=crop&q=80", pts: 10230 },
  { rank: 3, name: "Mia T.", avatar: "https://images.unsplash.com/photo-1596495578065-6e0763fa1141?w=150&auto=format&fit=crop&q=80", pts: 8910 },
  { rank: 4, name: "Kai B.", avatar: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80", pts: 7540 },
  // { rank: 5, name: "Priya S.", avatar: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=150&auto=format&fit=crop&q=80", pts: 6890 },
  // { rank: 12, name: "Alex (You)", avatar: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=150&auto=format&fit=crop&q=80", pts: 3210, isCurrentUser: true }
];

export const rewardsData = [
  {
    id: "rew-1",
    title: "$10 Roblox Gift Card",
    description: "Get 800 Robux to spend on custom avatars, skins, and game passes!",
    cost: 1000,
    icon: "🎮",
    category: "Gift Card",
    unlocked: true
  },
  {
    id: "rew-2",
    title: "Samsung Galaxy Tab Coupon",
    description: "Get 15% off on the Samsung Galaxy Tab S9 FE series.",
    cost: 500,
    icon: "📱",
    category: "Coupon",
    unlocked: true
  },
  {
    id: "rew-3",
    title: "Master Chess Badge",
    description: "An exclusive holographic badge for completing chess and logic skills path.",
    cost: 300,
    icon: "👑",
    category: "Badge",
    unlocked: false
  },
  {
    id: "rew-4",
    title: "$5 Amazon Gift Card",
    description: "Spend on your favorite books, toys, or crafts on Amazon.",
    cost: 600,
    icon: "📦",
    category: "Gift Card",
    unlocked: true
  },
  {
    id: "rew-5",
    title: "AI Explorer Certificate",
    description: "Official printable certificate of achievement for the Future Skills AI path.",
    cost: 150,
    icon: "🎓",
    category: "Certificate",
    unlocked: false
  }
];

export const skillsData = [
  {
    id: "skill-1",
    title: "Python Coding 🐍",
    description: "Learn logical thinking and code your first game with Python!",
    icon: "💻",
    lessons: 12,
    xpPoints: 350,
    color: "from-blue-400 to-indigo-600"
  },
  {
    id: "skill-2",
    title: "AI & Prompting 🤖",
    description: "Discover how to chat with AI responsibly and create amazing art.",
    icon: "✨",
    lessons: 8,
    xpPoints: 240,
    color: "from-purple-400 to-pink-600"
  },
  {
    id: "skill-3",
    title: "Chess Champion 👑",
    description: "Master chess openings, strategies, and become a tactician.",
    icon: "♟️",
    lessons: 10,
    xpPoints: 300,
    color: "from-yellow-400 to-orange-600"
  },
  {
    id: "skill-4",
    title: "Public Speaking 🎤",
    description: "Express your ideas with confidence, vocal range, and hand gestures.",
    icon: "🗣️",
    lessons: 6,
    xpPoints: 180,
    color: "from-green-400 to-teal-600"
  },
  {
    id: "skill-5",
    title: "Rocket Science 🚀",
    description: "Learn Newton's laws and build model rocket engines virtually.",
    icon: "✨",
    lessons: 9,
    xpPoints: 280,
    color: "from-red-400 to-rose-600"
  }
];
