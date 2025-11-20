import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { mockAuctions, mockAddresses } from '../lib/mockData';
import { formatCurrency } from '@/lib/currency';
import { CheckCircle } from 'lucide-react';

export function OrderReviewPage() {
  const navigate = useNavigate();
  const auction = mockAuctions[0];
  const address = mockAddresses[0];

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <h1 className="mb-8">Review Your Order</h1>

      <div className="space-y-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="mb-4">Item</h3>
            <div className="flex justify-between">
              <span>{auction.title}</span>
              <span>{formatCurrency(auction.currentBid)}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="mb-4">Shipping Address</h3>
            <p>{address.fullName}</p>
            <p className="text-gray-600">{address.addressLine1}</p>
            <p className="text-gray-600">{address.city}, {address.state} {address.zipCode}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="mb-4">Payment Method</h3>
            <p>Credit Card ending in 4242</p>
          </CardContent>
        </Card>

        <Button
          className="w-full"
          size="lg"
          onClick={() => navigate('/order-success/123')}
        >
          Confirm Order
        </Button>
      </div>
    </div>
  );
}
