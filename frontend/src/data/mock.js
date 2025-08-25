// Mock data for SUPERARKET application

export const mockArtworks = [
  {
    id: 1,
    title: 'Urban Reflections',
    artist: 'Maya Chen',
    price: 256,
    category: 'Photography',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=600&fit=crop',
    description: 'A stunning capture of city life through reflective surfaces, exploring the intersection of urban architecture and human presence.',
    inStock: true,
    featured: true
  },
  {
    id: 2,
    title: 'Ethereal Landscapes',
    artist: 'Alex Rivera',
    price: 189,
    category: 'Digital Art',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop',
    description: 'Digital compositions that blur the line between reality and imagination, creating dreamlike natural environments.',
    inStock: true,
    featured: true
  },
  {
    id: 3,
    title: 'Abstract Emotions',
    artist: 'Sofia Andersson',
    price: 342,
    category: 'Painting',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=600&fit=crop',
    description: 'Bold abstract paintings that translate human emotions into vibrant color compositions and dynamic forms.',
    inStock: true,
    featured: true
  },
  {
    id: 4,
    title: 'Midnight Series #3',
    artist: 'Jordan Kim',
    price: 298,
    category: 'Photography',
    image: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=600&h=600&fit=crop',
    description: 'Nocturnal urban photography capturing the mysterious beauty of cities after dark.',
    inStock: true,
    featured: false
  },
  {
    id: 5,
    title: 'Geometric Harmony',
    artist: 'Elena Volkov',
    price: 423,
    category: 'Mixed Media',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop',
    description: 'Mixed media works exploring the relationship between geometric precision and organic form.',
    inStock: true,
    featured: true
  },
  {
    id: 6,
    title: 'Temporal Fragments',
    artist: 'Marcus Thompson',
    price: 156,
    category: 'Digital Art',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=600&fit=crop',
    description: 'Digital art series examining the concept of time through fragmented visual narratives.',
    inStock: false,
    featured: false
  },
  {
    id: 7,
    title: 'Ocean Whispers',
    artist: 'Aria Nakamura',
    price: 267,
    category: 'Photography',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=600&fit=crop',
    description: 'Intimate seascape photography capturing the subtle moods and movements of coastal waters.',
    inStock: true,
    featured: true
  },
  {
    id: 8,
    title: 'Neon Dreams',
    artist: 'Kai Rodriguez',
    price: 378,
    category: 'Mixed Media',
    image: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=600&h=600&fit=crop',
    description: 'Neon-infused mixed media pieces exploring themes of technology, youth, and modern urban culture.',
    inStock: true,
    featured: true
  }
];

export const mockEvents = [
  {
    id: 1,
    title: 'Emerging Voices: Contemporary Art Showcase',
    description: 'A curated exhibition featuring breakthrough works from our newest artists across multiple mediums.',
    date: 'March 15, 2025',
    time: '7:00 PM - 10:00 PM',
    location: 'SUPERARKET Gallery, Brooklyn',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=400&fit=crop',
    attendees: 87,
    status: 'upcoming',
    month: 'MAR',
    day: '15'
  },
  {
    id: 2,
    title: 'Digital Frontiers: VR Art Experience',
    description: 'Immerse yourself in virtual reality artworks that push the boundaries of digital creativity.',
    date: 'March 22, 2025',
    time: '6:30 PM - 9:30 PM',
    location: 'Tech Arts Center, Manhattan',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
    attendees: 45,
    status: 'upcoming',
    month: 'MAR',
    day: '22'
  },
  {
    id: 3,
    title: 'Artist Talk: Sofia Andersson',
    description: 'An intimate conversation with rising abstract painter Sofia Andersson about her creative process.',
    date: 'March 28, 2025',
    time: '7:30 PM - 9:00 PM',
    location: 'SUPERARKET Studio, Queens',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=400&fit=crop',
    attendees: 32,
    status: 'upcoming',
    month: 'MAR',
    day: '28'
  },
  {
    id: 4,
    title: 'Photography Workshop: Urban Exploration',
    description: 'Learn advanced techniques for capturing the essence of city life with photographer Maya Chen.',
    date: 'April 5, 2025',
    time: '10:00 AM - 4:00 PM',
    location: 'Various NYC Locations',
    image: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=600&h=400&fit=crop',
    attendees: 15,
    status: 'filling-fast',
    month: 'APR',
    day: '05'
  }
];

export const mockCollections = [
  {
    id: 1,
    title: 'Urban Perspectives',
    description: 'Contemporary takes on city life and urban environments',
    artworkCount: 12,
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop',
    featured: true
  },
  {
    id: 2,
    title: 'Digital Horizons',
    description: 'Cutting-edge digital art and new media expressions',
    artworkCount: 18,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
    featured: true
  },
  {
    id: 3,
    title: 'Abstract Narratives',
    description: 'Stories told through color, form, and emotion',
    artworkCount: 9,
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=600&fit=crop',
    featured: false
  }
];

export const mockArtists = [
  {
    id: 1,
    name: 'Maya Chen',
    specialty: 'Street Photography',
    location: 'New York, USA',
    bio: 'Maya captures the pulse of urban life through her lens, finding beauty in everyday moments and architectural details.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face',
    artworks: 8,
    featured: true
  },
  {
    id: 2,
    name: 'Alex Rivera',
    specialty: 'Digital Art',
    location: 'Barcelona, Spain',
    bio: 'A digital native exploring the intersection of technology and nature through immersive digital landscapes.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
    artworks: 15,
    featured: true
  },
  {
    id: 3,
    name: 'Sofia Andersson',
    specialty: 'Abstract Painting',
    location: 'Stockholm, Sweden',
    bio: 'Sofia translates emotions into vibrant abstract compositions, working primarily with acrylics and mixed media.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face',
    artworks: 12,
    featured: true
  }
];