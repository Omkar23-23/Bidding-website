import { Link } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { mockOrders } from '../lib/mockData';
import { formatCurrency } from '@/lib/currency';
import { Package, Truck, CheckCircle, XCircle } from 'lucide-react';

export function MyOrdersPage() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return CheckCircle;
      case 'shipped': return Truck;
      case 'paid': return Package;
      case 'cancelled': return XCircle;
      default: return Package;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'shipped': return 'bg-blue-100 text-blue-800';
      case 'paid': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <DashboardLayout>
      <div>
        <h1 className="mb-6">My Orders</h1>

        <div className="space-y-4">
          {mockOrders.map(order => {
            const StatusIcon = getStatusIcon(order.status);
            return (
              <Card key={order.id}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <ImageWithFallback
                      src={order.auctionImage}
                      alt={order.auctionTitle}
                      className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="mb-1">{order.auctionTitle}</h3>
                          <p className="text-sm text-gray-500">
                            Order #{order.id} · {order.orderDate.toLocaleDateString()}
                          </p>
                        </div>
                        <Badge className={getStatusColor(order.status)}>
                          <StatusIcon className="mr-1 h-3 w-3" />
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div>
                          <div className="text-sm text-gray-500">Total Amount</div>
                          <div className="text-xl">{formatCurrency(order.amount)}</div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" asChild>
                            <Link to={`/orders/${order.id}`}>View Details</Link>
                          </Button>
                          {order.trackingNumber && (
                            <Button size="sm" asChild>
                              <Link to={`/orders/${order.id}`}>Track Order</Link>
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
