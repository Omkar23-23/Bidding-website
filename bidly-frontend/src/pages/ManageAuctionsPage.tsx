import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { mockAuctions } from '../lib/mockData';
import { formatCurrency } from '@/lib/currency';
import { Search, Eye, Trash2 } from 'lucide-react';

export function ManageAuctionsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-6">Manage Auctions</h1>

        <Card>
          <CardContent className="p-6">
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search auctions..."
                className="pl-10"
              />
            </div>

            <div className="space-y-4">
              {mockAuctions.map(auction => (
                <div key={auction.id} className="flex gap-4 p-4 border rounded-lg">
                  <ImageWithFallback
                    src={auction.images[0]}
                    alt={auction.title}
                    className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3>{auction.title}</h3>
                      <Badge>Active</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500">Current Bid</div>
                        <div>{formatCurrency(auction.currentBid)}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Bids</div>
                        <div>{auction.bidsCount}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Seller</div>
                        <div>{auction.sellerName}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
