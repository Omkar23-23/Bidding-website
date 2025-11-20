import { Link } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { mockAuctions } from '../lib/mockData';
import { formatCurrency } from '@/lib/currency';
import { Heart, Clock, Users } from 'lucide-react';

export function FavoritesPage() {
  const favorites = mockAuctions.slice(0, 6);

  const formatTimeLeft = (endTime: Date) => {
    const diff = endTime.getTime() - Date.now();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours > 24) return `${Math.floor(hours / 24)}d`;
    return `${hours}h`;
  };

  return (
    <DashboardLayout>
      <div>
        <h1 className="mb-6">My Favorites</h1>

        <div className="grid md:grid-cols-2 gap-6">
          {favorites.map(auction => (
            <Link key={auction.id} to={`/auctions/${auction.id}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-[4/3]">
                  <ImageWithFallback
                    src={auction.images[0]}
                    alt={auction.title}
                    className="w-full h-full object-cover"
                  />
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
                      {auction.watchers}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
