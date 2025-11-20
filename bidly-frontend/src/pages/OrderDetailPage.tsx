import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { mockOrders, mockAddresses } from '../lib/mockData';
import { formatCurrency } from '@/lib/currency';
import { Package, Truck, CheckCircle, MapPin } from 'lucide-react';

export function OrderDetailPage() {
  const { orderId } = useParams();
  const order = mockOrders.find(o => o.id === orderId) || mockOrders[0];
  const address = mockAddresses[0];

  const trackingSteps = [
    { label: 'Order Placed', date: order.orderDate.toLocaleDateString(), completed: true },
    { label: 'Processing', date: new Date(order.orderDate.getTime() + 1 * 24 * 60 * 60 * 1000).toLocaleDateString(), completed: true },
    { label: 'Shipped', date: order.trackingNumber ? new Date(order.orderDate.getTime() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString() : '-', completed: order.status === 'shipped' || order.status === 'delivered' },
    { label: 'Delivered', date: order.deliveryDate?.toLocaleDateString() || '-', completed: order.status === 'delivered' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'Orders', path: '/orders' },
            { label: `Order #${order.id}` }
          ]}
        />

        <div className="mt-6 mb-6 flex items-center justify-between">
          <div>
            <h1>Order #{order.id}</h1>
            <p className="text-gray-600">Placed on {order.orderDate.toLocaleDateString()}</p>
          </div>
          <Badge className="text-lg px-4 py-2">
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </Badge>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {trackingSteps.map((step, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          step.completed ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                        }`}>
                          <CheckCircle className="h-5 w-5" />
                        </div>
                        {index < trackingSteps.length - 1 && (
                          <div className={`w-0.5 h-12 ${step.completed ? 'bg-green-600' : 'bg-gray-200'}`} />
                        )}
                      </div>
                      <div className="flex-1 pb-8">
                        <h3 className="mb-1">{step.label}</h3>
                        <p className="text-sm text-gray-500">{step.date}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {order.trackingNumber && (
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Truck className="h-5 w-5 text-blue-600" />
                      <span>Tracking Number</span>
                    </div>
                    <p className="text-blue-600">{order.trackingNumber}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <ImageWithFallback
                    src={order.auctionImage}
                    alt={order.auctionTitle}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3>{order.auctionTitle}</h3>
                    <p className="text-xl text-blue-600 mt-2">{formatCurrency(order.amount)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Shipping Address</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-2 mb-2">
                  <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p>{address.fullName}</p>
                    <p className="text-gray-600">{address.addressLine1}</p>
                    {address.addressLine2 && <p className="text-gray-600">{address.addressLine2}</p>}
                    <p className="text-gray-600">
                      {address.city}, {address.state} {address.zipCode}
                    </p>
                    <p className="text-gray-600">{address.country}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>{formatCurrency(order.amount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span>Total</span>
                  <span className="text-xl">{formatCurrency(order.amount)}</span>
                </div>
              </CardContent>
            </Card>

            <Button variant="outline" className="w-full" asChild>
              <Link to={`/orders/${order.id}/invoice`}>Download Invoice</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
