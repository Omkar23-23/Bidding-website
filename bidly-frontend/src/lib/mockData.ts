import { formatCurrency } from './currency';

export interface Auction {
  id: string;
  title: string;
  description: string;
  category: string;
  currentBid: number;
  startingBid: number;
  buyNowPrice?: number;
  images: string[];
  endTime: Date;
  sellerId: string;
  sellerName: string;
  sellerRating: number;
  bidsCount: number;
  watchers: number;
  condition: string;
  shipping: string;
  location: string;
  featured?: boolean;
}

export interface Bid {
  id: string;
  auctionId: string;
  auctionTitle: string;
  amount: number;
  timestamp: Date;
  userId: string;
  userName: string;
  isWinning: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  rating: number;
  totalSales: number;
  joinedDate: Date;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  auctionTitle: string;
  auctionImage: string;
  amount: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: Date;
  deliveryDate?: Date;
  trackingNumber?: string;
}

export const mockAuctions: Auction[] = [
  {
    id: '1',
    title: 'Vintage Rolex Submariner Watch - Excellent Condition',
    description: 'Authentic vintage Rolex Submariner from 1984. Recently serviced with certificate of authenticity. Includes original box and papers.',
    category: 'Watches',
    currentBid: 8500,
    startingBid: 5000,
    buyNowPrice: 12000,
    images: [
      'https://images.unsplash.com/photo-1680810897186-372717262131?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMGF1Y3Rpb258ZW58MXx8fHwxNzYzMzkxMDY3fDA&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    sellerId: 's1',
    sellerName: 'John Collector',
    sellerRating: 4.8,
    bidsCount: 23,
    watchers: 145,
    condition: 'Excellent',
    shipping: 'Free Shipping',
    location: 'New York, USA',
    featured: true
  },
  {
    id: '2',
    title: 'Leica M6 Classic 35mm Film Camera',
    description: 'Classic Leica M6 rangefinder camera in black. Excellent working condition. Perfect for film photography enthusiasts.',
    category: 'Cameras',
    currentBid: 2200,
    startingBid: 1500,
    images: [
      'https://images.unsplash.com/photo-1495121553079-4c61bcce1894?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2FtZXJhfGVufDF8fHx8MTc2MzM2MzMxMXww&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    sellerId: 's2',
    sellerName: 'PhotoPro Shop',
    sellerRating: 4.9,
    bidsCount: 18,
    watchers: 92,
    condition: 'Very Good',
    shipping: `${formatCurrency(25)} Shipping`,
    location: 'Los Angeles, USA',
    featured: true
  },
  {
    id: '3',
    title: 'Louis Vuitton Limited Edition Handbag',
    description: 'Authentic Louis Vuitton limited edition handbag from 2020 collection. Comes with dust bag and authentication card.',
    category: 'Fashion',
    currentBid: 1800,
    startingBid: 1200,
    buyNowPrice: 2500,
    images: [
      'https://images.unsplash.com/photo-1601924928357-22d3b3abfcfb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMGhhbmRiYWd8ZW58MXx8fHwxNzYzMzA5MjM5fDA&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    endTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    sellerId: 's3',
    sellerName: 'Luxury Boutique',
    sellerRating: 4.7,
    bidsCount: 31,
    watchers: 203,
    condition: 'Like New',
    shipping: 'Free Shipping',
    location: 'Miami, USA',
    featured: true
  },
  {
    id: '4',
    title: 'Antique Victorian Writing Desk',
    description: 'Beautiful Victorian era writing desk from 1890s. Solid mahogany construction with original brass hardware.',
    category: 'Furniture',
    currentBid: 950,
    startingBid: 600,
    images: [
      'https://images.unsplash.com/photo-1544691560-fc2053d97726?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbnRpcXVlJTIwZnVybml0dXJlfGVufDF8fHx8MTc2MzM5MTA2N3ww&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    sellerId: 's4',
    sellerName: 'Antique Haven',
    sellerRating: 4.6,
    bidsCount: 12,
    watchers: 67,
    condition: 'Good',
    shipping: `Local Pickup or ${formatCurrency(150)} Shipping`,
    location: 'Boston, USA'
  },
  {
    id: '5',
    title: 'Original Abstract Painting by Emerging Artist',
    description: 'Contemporary abstract oil painting on canvas. 36x48 inches. Signed and dated by the artist.',
    category: 'Art',
    currentBid: 650,
    startingBid: 400,
    images: [
      'https://images.unsplash.com/photo-1763120432261-7b57026400ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWN0aWJsZSUyMGFydHxlbnwxfHx8fDE3NjMzOTEwNjd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    endTime: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    sellerId: 's5',
    sellerName: 'ArtGallery NYC',
    sellerRating: 4.8,
    bidsCount: 8,
    watchers: 34,
    condition: 'New',
    shipping: `${formatCurrency(50)} Shipping`,
    location: 'New York, USA'
  },
  {
    id: '6',
    title: 'Diamond Engagement Ring - 2 Carat',
    description: 'Stunning 2 carat diamond engagement ring in platinum setting. GIA certified, excellent cut.',
    category: 'Jewelry',
    currentBid: 7200,
    startingBid: 5500,
    images: [
      'https://images.unsplash.com/photo-1654422958642-6b4ca03a8796?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwZGlhbW9uZHN8ZW58MXx8fHwxNzYzMzczNzk5fDA&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    endTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    sellerId: 's1',
    sellerName: 'John Collector',
    sellerRating: 4.8,
    bidsCount: 45,
    watchers: 278,
    condition: 'Excellent',
    shipping: 'Free Insured Shipping',
    location: 'New York, USA'
  },
  {
    id: '7',
    title: 'Signed Basketball - Michael Jordan',
    description: 'Authentic signed basketball by Michael Jordan. Comes with certificate of authenticity and display case.',
    category: 'Sports',
    currentBid: 1500,
    startingBid: 1000,
    images: [
      'https://images.unsplash.com/photo-1512144825472-b4d1e4cdeb68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBtZW1vcmFiaWxpYXxlbnwxfHx8fDE3NjMzOTEwNjh8MA&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    endTime: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
    sellerId: 's6',
    sellerName: 'Sports Collectibles',
    sellerRating: 4.9,
    bidsCount: 27,
    watchers: 189,
    condition: 'Excellent',
    shipping: 'Free Shipping',
    location: 'Chicago, USA'
  },
  {
    id: '8',
    title: 'MacBook Pro 16" M3 Max - Like New',
    description: 'Latest MacBook Pro 16" with M3 Max chip, 64GB RAM, 2TB SSD. Only 2 months old, barely used.',
    category: 'Electronics',
    currentBid: 3200,
    startingBid: 2800,
    buyNowPrice: 3800,
    images: [
      'https://images.unsplash.com/photo-1629539486241-723b416a1a36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljcyUyMGF1Y3Rpb258ZW58MXx8fHwxNzYzMzkxMDY4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    endTime: new Date(Date.now() + 12 * 60 * 60 * 1000),
    sellerId: 's7',
    sellerName: 'TechDeals',
    sellerRating: 4.7,
    bidsCount: 52,
    watchers: 312,
    condition: 'Like New',
    shipping: 'Free Shipping',
    location: 'San Francisco, USA'
  }
];

export const mockBids: Bid[] = [
  {
    id: 'b1',
    auctionId: '1',
    auctionTitle: 'Vintage Rolex Submariner Watch',
    amount: 8500,
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    userId: 'u1',
    userName: 'CurrentUser',
    isWinning: true
  },
  {
    id: 'b2',
    auctionId: '3',
    auctionTitle: 'Louis Vuitton Limited Edition Handbag',
    amount: 1800,
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    userId: 'u1',
    userName: 'CurrentUser',
    isWinning: true
  },
  {
    id: 'b3',
    auctionId: '5',
    auctionTitle: 'Original Abstract Painting',
    amount: 620,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    userId: 'u1',
    userName: 'CurrentUser',
    isWinning: false
  }
];

export const mockOrders: Order[] = [
  {
    id: 'o1',
    auctionTitle: 'Vintage Camera Collection',
    auctionImage: 'https://images.unsplash.com/photo-1495121553079-4c61bcce1894?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2FtZXJhfGVufDF8fHx8MTc2MzM2MzMxMXww&ixlib=rb-4.1.0&q=80&w=400',
    amount: 1250,
    status: 'delivered',
    orderDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    deliveryDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    trackingNumber: 'TRK123456789'
  },
  {
    id: 'o2',
    auctionTitle: 'Designer Watch',
    auctionImage: 'https://images.unsplash.com/photo-1680810897186-372717262131?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMGF1Y3Rpb258ZW58MXx8fHwxNzYzMzkxMDY3fDA&ixlib=rb-4.1.0&q=80&w=400',
    amount: 3500,
    status: 'shipped',
    orderDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    trackingNumber: 'TRK987654321'
  },
  {
    id: 'o3',
    auctionTitle: 'Antique Vase',
    auctionImage: 'https://images.unsplash.com/photo-1544691560-fc2053d97726?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbnRpcXVlJTIwZnVybml0dXJlfGVufDF8fHx8MTc2MzM5MTA2N3ww&ixlib=rb-4.1.0&q=80&w=400',
    amount: 850,
    status: 'paid',
    orderDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
  }
];

export const mockAddresses: Address[] = [
  {
    id: 'a1',
    fullName: 'John Doe',
    phone: '+1 (555) 123-4567',
    addressLine1: '123 Main Street',
    addressLine2: 'Apt 4B',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'United States',
    isDefault: true
  },
  {
    id: 'a2',
    fullName: 'John Doe',
    phone: '+1 (555) 987-6543',
    addressLine1: '456 Oak Avenue',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90001',
    country: 'United States',
    isDefault: false
  }
];

export const categories = [
  { name: 'Watches', icon: '⌚', count: 234 },
  { name: 'Jewelry', icon: '💎', count: 187 },
  { name: 'Art', icon: '🎨', count: 156 },
  { name: 'Fashion', icon: '👜', count: 289 },
  { name: 'Electronics', icon: '💻', count: 345 },
  { name: 'Furniture', icon: '🪑', count: 123 },
  { name: 'Cameras', icon: '📷', count: 98 },
  { name: 'Sports', icon: '⚽', count: 167 }
];
