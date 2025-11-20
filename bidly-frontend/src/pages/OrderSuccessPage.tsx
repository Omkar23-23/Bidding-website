import { Link, useParams } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { CheckCircle, Package, Download } from 'lucide-react';

export function OrderSuccessPage() {
  const { orderId } = useParams();

  return (
    <div className="container mx-auto px-4 py-16">
      <Card className="max-w-2xl mx-auto text-center">
        <CardContent className="p-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          
          <h1 className="mb-4">Order Confirmed!</h1>
          <p className="text-gray-600 mb-8">
            Thank you for your purchase. Your order #{orderId} has been confirmed and will be shipped soon.
          </p>

          <div className="space-y-4 max-w-sm mx-auto">
            <Button className="w-full" asChild>
              <Link to={`/orders/${orderId}`}>
                <Package className="mr-2 h-4 w-4" />
                Track Your Order
              </Link>
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <Link to={`/orders/${orderId}/invoice`}>
                <Download className="mr-2 h-4 w-4" />
                Download Invoice
              </Link>
            </Button>
            <Button variant="ghost" className="w-full" asChild>
              <Link to="/auctions">Continue Shopping</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
