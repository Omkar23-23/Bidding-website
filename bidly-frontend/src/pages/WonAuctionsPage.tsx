import { Link } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { mockAuctions } from '../lib/mockData';
import { formatCurrency } from '@/lib/currency';
import { Trophy, Package } from 'lucide-react';

export function WonAuctionsPage() {
  const wonAuctions = mockAuctions.slice(0, 3).map((auction, index) => ({
    ...auction,
    wonDate: new Date(Date.now() - (index + 1) * 7 * 24 * 60 * 60 * 1000),
    isPaid: index < 2,
    isShipped: index === 0
  }));

  return (
    <DashboardLayout>
      <div>
        <div className="mb-6">
          <h1 className="mb-2">Won Auctions</h1>
          <p className="text-gray-600">Auctions you've successfully won</p>
        </div>

        <div className="space-y-4">
          {wonAuctions.map(auction => (
            <Card key={auction.id} className="overflow-hidden">
              <div className="flex gap-4 p-4">
                <ImageWithFallback
                  src={auction.images[0]}
                  alt={auction.title}
                  className="w-32 h-32 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="mb-1">{auction.title}</h3>
                      <p className="text-sm text-gray-500">
                        Won on {auction.wonDate.toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge variant={auction.isShipped ? 'default' : auction.isPaid ? 'secondary' : 'outline'}>
                        {auction.isShipped ? 'Shipped' : auction.isPaid ? 'Paid' : 'Payment Pending'}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                    <div>
                      <div className="text-gray-500">Final Price</div>
                      <div className="text-green-600 text-xl">{formatCurrency(auction.currentBid)}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Seller</div>
                      <div>{auction.sellerName}</div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {!auction.isPaid ? (
                      <Button asChild>
                        <Link to={`/cashout/${auction.id}`}>
                          Complete Payment
                        </Link>
                      </Button>
                    ) : auction.isShipped ? (
                      <Button variant="outline" asChild>
                        <Link to={`/orders/${auction.id}`}>
                          <Package className="mr-2 h-4 w-4" />
                          Track Order
                        </Link>
                      </Button>
                    ) : (
                      <Button variant="outline" disabled>
                        Awaiting Shipment
                      </Button>
                    )}
                    <Button variant="ghost" asChild>
                      <Link to={`/auctions/${auction.id}`}>
                        View Details
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}

          {wonAuctions.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <Trophy className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p className="text-gray-500 mb-4">You haven't won any auctions yet</p>
                <Button asChild>
                  <Link to="/auctions">Browse Auctions</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
