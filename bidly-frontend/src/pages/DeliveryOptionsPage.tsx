import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Truck, Package, Zap } from 'lucide-react';
import { formatCurrency } from '@/lib/currency';

export function DeliveryOptionsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="mb-8 text-center">Choose Delivery Option</h1>
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader className="text-center">
            <Package className="h-12 w-12 mx-auto mb-4 text-blue-600" />
            <CardTitle>Standard</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="text-3xl mb-2">{formatCurrency(5)}</div>
            <p className="text-gray-600 mb-4">5-7 business days</p>
            <Button className="w-full">Select</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer border-blue-500 border-2">
          <CardHeader className="text-center">
            <Truck className="h-12 w-12 mx-auto mb-4 text-blue-600" />
            <CardTitle>Express</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="text-3xl mb-2">{formatCurrency(15)}</div>
            <p className="text-gray-600 mb-4">2-3 business days</p>
            <Button className="w-full">Select</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader className="text-center">
            <Zap className="h-12 w-12 mx-auto mb-4 text-blue-600" />
            <CardTitle>Overnight</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="text-3xl mb-2">{formatCurrency(30)}</div>
            <p className="text-gray-600 mb-4">Next day delivery</p>
            <Button className="w-full">Select</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
