import { Link } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { mockBids, mockAuctions } from '../lib/mockData';
import { formatCurrency } from '@/lib/currency';
import { Clock, TrendingUp } from 'lucide-react';

export function MyBidsPage() {
  const activeBids = mockBids.filter(b => {
    const auction = mockAuctions.find(a => a.id === b.auctionId);
    return auction && auction.endTime > new Date();
  });

  const completedBids = [
    { ...mockBids[0], status: 'won' as const },
    { ...mockBids[1], status: 'lost' as const, isWinning: false }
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

  const BidCard = ({ bid, isCompleted = false, status }: any) => {
    const auction = mockAuctions.find(a => a.id === bid.auctionId);
    if (!auction) return null;

    return (
      <Link to={`/auctions/${bid.auctionId}`}>
        <Card className="overflow-hidden hover:shadow-md transition-shadow">
          <div className="flex gap-4 p-4">
            <ImageWithFallback
              src={auction.images[0]}
              alt={auction.title}
              className="w-32 h-32 object-cover rounded-lg flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="line-clamp-2">{auction.title}</h3>
                {!isCompleted && (
                  <Badge variant={bid.isWinning ? 'default' : 'secondary'}>
                    {bid.isWinning ? 'Leading' : 'Outbid'}
                  </Badge>
                )}
                {isCompleted && (
                  <Badge variant={status === 'won' ? 'default' : 'destructive'}>
                    {status === 'won' ? 'Won' : 'Lost'}
                  </Badge>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                <div>
                  <div className="text-gray-500">Your Bid</div>
                  <div className="text-blue-600">{formatCurrency(bid.amount)}</div>
                </div>
                <div>
                  <div className="text-gray-500">Current Bid</div>
                  <div>{formatCurrency(auction.currentBid)}</div>
                </div>
              </div>

              {!isCompleted && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>Ends in {formatTimeLeft(auction.endTime)}</span>
                </div>
              )}

              <div className="text-xs text-gray-500 mt-2">
                Bid placed {new Date(bid.timestamp).toLocaleDateString()}
              </div>
            </div>
          </div>
        </Card>
      </Link>
    );
  };

  return (
    <DashboardLayout>
      <div>
        <h1 className="mb-6">My Bids</h1>

        <Tabs defaultValue="active">
          <TabsList>
            <TabsTrigger value="active">
              Active ({activeBids.length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed ({completedBids.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4 mt-6">
            {activeBids.map(bid => (
              <BidCard key={bid.id} bid={bid} />
            ))}

            {activeBids.length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <TrendingUp className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-gray-500 mb-4">You don't have any active bids</p>
                  <Link to="/auctions" className="text-blue-600 hover:underline">
                    Browse auctions
                  </Link>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4 mt-6">
            {completedBids.map(bid => (
              <BidCard key={bid.id} bid={bid} isCompleted status={bid.status} />
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
