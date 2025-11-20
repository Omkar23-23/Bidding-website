import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { mockAuctions, categories } from '../lib/mockData';
import { formatCurrency } from '@/lib/currency';
import { Clock, Users, ArrowRight, TrendingUp, Shield, Award } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

export function HomePage() {
  const featuredAuctions = mockAuctions.filter(a => a.featured);
  const endingSoon = mockAuctions.filter(a => {
    const hoursLeft = (a.endTime.getTime() - Date.now()) / (1000 * 60 * 60);
    return hoursLeft < 24;
  });

  const formatTimeLeft = (endTime: Date) => {
    const diff = endTime.getTime() - Date.now();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 24) {
      return `${Math.floor(hours / 24)}d ${hours % 24}h`;
    }
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-6">Discover Unique Items Through Competitive Bidding</h1>
            <p className="mb-8 text-blue-100">
              Join thousands of buyers and sellers in the most trusted online auction marketplace
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/auctions">Browse Auctions</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600" asChild>
                <Link to="/sell/create">Start Selling</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl text-blue-600 mb-2">10K+</div>
              <div className="text-gray-600">Active Auctions</div>
            </div>
            <div>
              <div className="text-3xl text-blue-600 mb-2">50K+</div>
              <div className="text-gray-600">Happy Users</div>
            </div>
            <div>
              <div className="text-3xl text-blue-600 mb-2">
                {`${formatCurrency(5_000_000).replace(/\.00$/, '')}+`}
              </div>
              <div className="text-gray-600">Items Sold</div>
            </div>
            <div>
              <div className="text-3xl text-blue-600 mb-2">98%</div>
              <div className="text-gray-600">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Auctions */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="mb-2">Featured Auctions</h2>
              <p className="text-gray-600">Hand-picked premium items</p>
            </div>
            <Button variant="ghost" asChild>
              <Link to="/auctions">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredAuctions.map((auction) => (
              <Link key={auction.id} to={`/auctions/${auction.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-[4/3] relative">
                    <ImageWithFallback
                      src={auction.images[0]}
                      alt={auction.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                      Featured
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="mb-2 line-clamp-2">{auction.title}</h3>
                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-2xl text-blue-600">{formatCurrency(auction.currentBid)}</span>
                      <span className="text-sm text-gray-500">{auction.bidsCount} bids</span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {formatTimeLeft(auction.endTime)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {auction.watchers} watching
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-2">Browse by Category</h2>
            <p className="text-gray-600">Find what you're looking for</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/auctions?category=${category.name.toLowerCase()}`}
              >
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3">{category.icon}</div>
                    <h3 className="mb-1">{category.name}</h3>
                    <p className="text-sm text-gray-500">{category.count} items</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ending Soon Slider */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-2">Ending Soon</h2>
            <p className="text-gray-600">Don't miss out on these auctions</p>
          </div>

          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 5000,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent>
              {endingSoon.map((auction) => (
                <CarouselItem key={auction.id}>
                  <Link to={`/auctions/${auction.id}`}>
                    <Card className="overflow-hidden">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="aspect-[4/3] md:aspect-auto">
                          <ImageWithFallback
                            src={auction.images[0]}
                            alt={auction.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-6 flex flex-col justify-center">
                          <div className="inline-block bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm mb-4 w-fit">
                            Ending Soon
                          </div>
                          <h2 className="mb-4">{auction.title}</h2>
                          <p className="text-gray-600 mb-6 line-clamp-3">{auction.description}</p>
                          <div className="flex items-center gap-8 mb-6">
                            <div>
                              <div className="text-sm text-gray-500 mb-1">Current Bid</div>
                              <div className="text-3xl text-blue-600">{formatCurrency(auction.currentBid)}</div>
                            </div>
                            <div>
                              <div className="text-sm text-gray-500 mb-1">Time Left</div>
                              <div className="text-2xl text-red-600">{formatTimeLeft(auction.endTime)}</div>
                            </div>
                          </div>
                          <Button size="lg" className="w-full">Place Bid</Button>
                        </div>
                      </div>
                    </Card>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-2">Why Choose Bidly?</h2>
            <p className="text-gray-600">The trusted marketplace for online auctions</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="mb-2">Secure Transactions</h3>
                <p className="text-gray-600">
                  Your payments and personal information are protected with industry-leading security
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="mb-2">Best Prices</h3>
                <p className="text-gray-600">
                  Competitive bidding ensures you get the best deal on unique items
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="mb-2">Quality Guaranteed</h3>
                <p className="text-gray-600">
                  All items are verified and sellers are rated by our community
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4">Ready to Start Bidding?</h2>
          <p className="mb-8 text-blue-100 max-w-2xl mx-auto">
            Join our community of buyers and sellers today. It's free to sign up!
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/register">Create Free Account</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}