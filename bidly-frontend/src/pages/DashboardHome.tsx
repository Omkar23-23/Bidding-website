import { Link } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { mockBids, mockAuctions } from '../lib/mockData';
import { formatCurrency } from '@/lib/currency';
import { Gavel, Trophy, Heart, ShoppingBag, TrendingUp, Clock, ArrowRight } from 'lucide-react';

export function DashboardHome() {
  const activeBids = mockBids.filter(b => b.isWinning);
  const watchlist = mockAuctions.slice(0, 3);
  
  const stats = [
    { label: 'Active Bids', value: mockBids.length, icon: Gavel, color: 'bg-blue-100 text-blue-600' },
    { label: 'Won Auctions', value: 5, icon: Trophy, color: 'bg-green-100 text-green-600' },
    { label: 'Watching', value: watchlist.length, icon: Heart, color: 'bg-red-100 text-red-600' },
    { label: 'Total Spent', value: formatCurrency(12_500), icon: ShoppingBag, color: 'bg-purple-100 text-purple-600' }
  ];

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
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's your bidding overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                      <p className="text-2xl">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Active Bids */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Active Bids</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/bids">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeBids.map((bid) => {
                const auction = mockAuctions.find(a => a.id === bid.auctionId);
                if (!auction) return null;

                return (
                  <Link
                    key={bid.id}
                    to={`/auctions/${bid.auctionId}`}
                    className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <ImageWithFallback
                      src={auction.images[0]}
                      alt={auction.title}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="mb-1">{auction.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>Your bid: {formatCurrency(bid.amount)}</span>
                        <span className="text-green-600">Leading</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm text-gray-600 mb-1">
                        <Clock className="h-4 w-4" />
                        {formatTimeLeft(auction.endTime)}
                      </div>
                      <div className="text-blue-600">{formatCurrency(auction.currentBid)}</div>
                    </div>
                  </Link>
                );
              })}

              {activeBids.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Gavel className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>No active bids</p>
                  <Button className="mt-4" asChild>
                    <Link to="/auctions">Browse Auctions</Link>
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Watchlist */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Watchlist</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/favorites">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {watchlist.map((auction) => (
                <Link key={auction.id} to={`/auctions/${auction.id}`}>
                  <Card className="overflow-hidden hover:shadow-md transition-shadow">
                    <div className="aspect-[4/3]">
                      <ImageWithFallback
                        src={auction.images[0]}
                        alt={auction.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="mb-2 line-clamp-1 text-sm">{auction.title}</h3>
                      <div className="flex items-center justify-between">
                        <span className="text-blue-600">{formatCurrency(auction.currentBid)}</span>
                        <span className="text-sm text-gray-500">{formatTimeLeft(auction.endTime)}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
                <Link to="/auctions">
                  <TrendingUp className="h-6 w-6" />
                  <span>Browse Auctions</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
                <Link to="/sell/create">
                  <Gavel className="h-6 w-6" />
                  <span>Create Auction</span>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
