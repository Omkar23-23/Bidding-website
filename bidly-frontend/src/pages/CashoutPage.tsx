import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { mockAuctions, mockAddresses } from '../lib/mockData';
import { formatCurrency } from '@/lib/currency';
import { CreditCard, Building, MapPin } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function CashoutPage() {
  const { auctionId } = useParams();
  const navigate = useNavigate();
  const auction = mockAuctions.find(a => a.id === auctionId);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [selectedAddress, setSelectedAddress] = useState(mockAddresses[0].id);

  if (!auction) return <div>Auction not found</div>;

  const handleCheckout = () => {
    toast.success('Payment processed successfully!');
    navigate(`/order-success/ord-${Date.now()}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'Checkout' }
          ]}
        />

        <h1 className="mt-6 mb-8">Complete Your Purchase</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Shipping Address</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={selectedAddress} onValueChange={setSelectedAddress}>
                  {mockAddresses.map(address => (
                    <div key={address.id} className="flex items-start space-x-3 p-4 border rounded-lg">
                      <RadioGroupItem value={address.id} id={address.id} />
                      <Label htmlFor={address.id} className="flex-1 cursor-pointer">
                        <div className="flex items-center gap-2 mb-2">
                          <MapPin className="h-4 w-4" />
                          <span>{address.fullName}</span>
                        </div>
                        <p className="text-sm text-gray-600">
                          {address.addressLine1}, {address.city}, {address.state} {address.zipCode}
                        </p>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="flex items-center space-x-3 p-4 border rounded-lg">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card" className="flex-1 cursor-pointer flex items-center gap-2">
                      <CreditCard className="h-5 w-5" />
                      Credit / Debit Card
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-4 border rounded-lg">
                    <RadioGroupItem value="bank" id="bank" />
                    <Label htmlFor="bank" className="flex-1 cursor-pointer flex items-center gap-2">
                      <Building className="h-5 w-5" />
                      Bank Transfer
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="mb-2 line-clamp-2">{auction.title}</h3>
                  <p className="text-sm text-gray-500">{auction.category}</p>
                </div>

                <div className="space-y-2 pt-4 border-t">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Item Price</span>
                    <span>{formatCurrency(auction.currentBid)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span>{auction.shipping.includes('Free') ? 'Free' : formatCurrency(25)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span>Total</span>
                    <span className="text-xl">{formatCurrency(auction.currentBid)}</span>
                  </div>
                </div>

                <Button className="w-full" size="lg" onClick={handleCheckout}>
                  Complete Payment
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
