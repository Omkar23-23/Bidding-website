import { Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { mockAuctions } from '../lib/mockData';
import { formatCurrency } from '@/lib/currency';
import { Plus, Edit, Eye, Trash2 } from 'lucide-react';

export function MyListingsPage() {
  const activeListings = mockAuctions.slice(0, 3);
  const completedListings = mockAuctions.slice(3, 5);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'My Listings' }
          ]}
        />

        <div className="flex items-center justify-between mt-6 mb-6">
          <h1>My Listings</h1>
          <Button asChild>
            <Link to="/sell/create">
              <Plus className="mr-2 h-4 w-4" />
              Create New Auction
            </Link>
          </Button>
        </div>

        <Tabs defaultValue="active">
          <TabsList>
            <TabsTrigger value="active">Active ({activeListings.length})</TabsTrigger>
            <TabsTrigger value="completed">Completed ({completedListings.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4 mt-6">
            {activeListings.map(auction => (
              <Card key={auction.id}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <ImageWithFallback
                      src={auction.images[0]}
                      alt={auction.title}
                      className="w-32 h-32 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3>{auction.title}</h3>
                        <Badge>Active</Badge>
                      </div>

                      <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                        <div>
                          <div className="text-gray-500">Current Bid</div>
                          <div className="text-blue-600">{formatCurrency(auction.currentBid)}</div>
                        </div>
                        <div>
                          <div className="text-gray-500">Bids</div>
                          <div>{auction.bidsCount}</div>
                        </div>
                        <div>
                          <div className="text-gray-500">Watchers</div>
                          <div>{auction.watchers}</div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link to={`/auctions/${auction.id}`}>
                            <Eye className="mr-2 h-4 w-4" />
                            View
                          </Link>
                        </Button>
                        <Button variant="outline" size="sm" asChild>
                          <Link to={`/sell/edit/${auction.id}`}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </Link>
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4 mt-6">
            {completedListings.map(auction => (
              <Card key={auction.id}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <ImageWithFallback
                      src={auction.images[0]}
                      alt={auction.title}
                      className="w-32 h-32 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3>{auction.title}</h3>
                        <Badge variant="secondary">Sold</Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                        <div>
                          <div className="text-gray-500">Final Price</div>
                          <div className="text-green-600">{formatCurrency(auction.currentBid)}</div>
                        </div>
                        <div>
                          <div className="text-gray-500">Total Bids</div>
                          <div>{auction.bidsCount}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
