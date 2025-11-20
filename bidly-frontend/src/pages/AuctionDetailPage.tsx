import { useState } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { mockAuctions } from '../lib/mockData';
import { formatCurrency } from '@/lib/currency';
import { Clock, Heart, Share2, MapPin, Truck, Star, Shield, TrendingUp } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { useAuth } from '../context/AuthContext';

export function AuctionDetailPage() {
  const { id } = useParams();
  const auction = mockAuctions.find(a => a.id === id);
  const [bidAmount, setBidAmount] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  if (!auction) {
    return <div className="container mx-auto px-4 py-16 text-center">Auction not found</div>;
  }

  const similarAuctions = mockAuctions.filter(a => a.category === auction.category && a.id !== auction.id).slice(0, 3);
  
  const bidHistory = [
    { bidder: 'User****123', amount: auction.currentBid, time: '2 minutes ago' },
    { bidder: 'Collector****89', amount: auction.currentBid - 100, time: '15 minutes ago' },
    { bidder: 'Buyer****456', amount: auction.currentBid - 250, time: '1 hour ago' },
    { bidder: 'User****789', amount: auction.currentBid - 400, time: '2 hours ago' },
    { bidder: 'Pro****321', amount: auction.currentBid - 550, time: '3 hours ago' }
  ];

  const formatTimeLeft = (endTime: Date) => {
    const diff = endTime.getTime() - Date.now();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    return { days, hours, minutes, seconds };
  };

  const timeLeft = formatTimeLeft(auction.endTime);

  const handlePlaceBid = () => {
    if (!isAuthenticated) {
      toast.error('Please log in to place a bid');
      navigate('/login', { replace: false, state: { from: location.pathname } });
      return;
    }

    const amount = parseFloat(bidAmount);
    if (!amount || amount <= auction.currentBid) {
      toast.error('Bid must be higher than current bid');
      return;
    }
    toast.success(`Bid of ${formatCurrency(amount)} placed successfully!`);
    setBidAmount('');
  };

  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
    toast.success(isFavorited ? 'Removed from favorites' : 'Added to favorites');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'Auctions', path: '/auctions' },
            { label: auction.title }
          ]}
        />

        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          {/* Left Column - Images */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden mb-6">
              <div className="aspect-[4/3]">
                <ImageWithFallback
                  src={auction.images[selectedImage]}
                  alt={auction.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </Card>

            {auction.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 mb-6">
                {auction.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 ${
                      selectedImage === index ? 'border-blue-600' : 'border-transparent'
                    }`}
                  >
                    <ImageWithFallback
                      src={image}
                      alt={`${auction.title} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Tabs - Description, Bid History, Shipping */}
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="w-full">
                <TabsTrigger value="description" className="flex-1">Description</TabsTrigger>
                <TabsTrigger value="history" className="flex-1">Bid History</TabsTrigger>
                <TabsTrigger value="shipping" className="flex-1">Shipping</TabsTrigger>
              </TabsList>
              
              <TabsContent value="description">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="mb-4">Item Description</h3>
                    <p className="text-gray-700 whitespace-pre-line mb-6">{auction.description}</p>
                    
                    <div className="grid sm:grid-cols-2 gap-4 pt-6 border-t">
                      <div>
                        <div className="text-sm text-gray-500 mb-1">Condition</div>
                        <div>{auction.condition}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500 mb-1">Category</div>
                        <div>{auction.category}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500 mb-1">Location</div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {auction.location}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500 mb-1">Starting Bid</div>
                        <div>{formatCurrency(auction.startingBid)}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="history">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="mb-4">Bid History ({auction.bidsCount} bids)</h3>
                    <div className="space-y-3">
                      {bidHistory.map((bid, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between py-3 border-b last:border-0"
                        >
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback>{bid.bidder[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div>{bid.bidder}</div>
                              <div className="text-sm text-gray-500">{bid.time}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-green-600">{formatCurrency(bid.amount)}</div>
                            {index === 0 && (
                              <Badge className="mt-1">Leading Bid</Badge>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="shipping">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="mb-4">Shipping Information</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Truck className="h-5 w-5 text-blue-600 mt-1" />
                        <div>
                          <div className="mb-1">Shipping Method</div>
                          <div className="text-gray-600">{auction.shipping}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 text-blue-600 mt-1" />
                        <div>
                          <div className="mb-1">Ships From</div>
                          <div className="text-gray-600">{auction.location}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Shield className="h-5 w-5 text-blue-600 mt-1" />
                        <div>
                          <div className="mb-1">Buyer Protection</div>
                          <div className="text-gray-600">
                            Full refund if item doesn't match description or arrives damaged
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - Bidding */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="mb-4">{auction.title}</h2>
                
                {/* Timer */}
                <div className="bg-gray-100 rounded-lg p-4 mb-6">
                  <div className="text-sm text-gray-600 mb-2">Time Remaining</div>
                  <div className="grid grid-cols-4 gap-2">
                    <div className="text-center">
                      <div className="text-2xl">{timeLeft.days}</div>
                      <div className="text-xs text-gray-500">Days</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl">{timeLeft.hours}</div>
                      <div className="text-xs text-gray-500">Hours</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl">{timeLeft.minutes}</div>
                      <div className="text-xs text-gray-500">Mins</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl">{timeLeft.seconds}</div>
                      <div className="text-xs text-gray-500">Secs</div>
                    </div>
                  </div>
                </div>

                {/* Current Bid */}
                <div className="mb-6">
                  <div className="text-sm text-gray-600 mb-1">Current Bid</div>
                  <div className="text-3xl text-blue-600 mb-2">{formatCurrency(auction.currentBid)}</div>
                  <div className="text-sm text-gray-600">{auction.bidsCount} bids · {auction.watchers} watching</div>
                </div>

                {/* Bid Input */}
                <div className="mb-4">
                  <div className="text-sm mb-2">
                    Minimum bid: {formatCurrency(auction.currentBid + 50)}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="Enter bid amount"
                      value={bidAmount}
                      onChange={(e) => setBidAmount(e.target.value)}
                    />
                    <Button onClick={handlePlaceBid}>
                      Bid
                    </Button>
                  </div>
                </div>

                {auction.buyNowPrice && (
                  <Button variant="secondary" className="w-full mb-4">
                    Buy Now - {formatCurrency(auction.buyNowPrice)}
                  </Button>
                )}

                <div className="flex gap-2 mb-6">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={handleFavorite}
                  >
                    <Heart className={`h-4 w-4 mr-2 ${isFavorited ? 'fill-red-500 text-red-500' : ''}`} />
                    Save
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>

                {/* Seller Info */}
                <div className="border-t pt-6">
                  <h4 className="mb-3">Seller Information</h4>
                  <div className="flex items-start gap-3 mb-4">
                    <Avatar>
                      <AvatarFallback>{auction.sellerName[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="mb-1">{auction.sellerName}</div>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>{auction.sellerRating}</span>
                        </div>
                        <span className="text-gray-400">·</span>
                        <span className="text-gray-600">98% positive</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full" asChild>
                    <Link to={`/sellers/${auction.sellerId}`}>View Profile</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Similar Auctions */}
        {similarAuctions.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6">Similar Auctions</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {similarAuctions.map((similar) => (
                <Link key={similar.id} to={`/auctions/${similar.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-[4/3]">
                      <ImageWithFallback
                        src={similar.images[0]}
                        alt={similar.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="mb-2 line-clamp-2">{similar.title}</h3>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl text-blue-600">{formatCurrency(similar.currentBid)}</span>
                        <span className="text-sm text-gray-500">{similar.bidsCount} bids</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
