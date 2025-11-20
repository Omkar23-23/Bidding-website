import { useParams } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { mockOrders, mockAddresses } from '../lib/mockData';
import { formatCurrency } from '@/lib/currency';
import { Download, Printer } from 'lucide-react';

export function InvoicePage() {
  const { orderId } = useParams();
  const order = mockOrders.find(o => o.id === orderId) || mockOrders[0];
  const address = mockAddresses[0];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex justify-end gap-2 mb-6 no-print">
        <Button variant="outline" onClick={() => window.print()}>
          <Printer className="mr-2 h-4 w-4" />
          Print
        </Button>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Download PDF
        </Button>
      </div>

      <Card>
        <CardContent className="p-12">
          <div className="flex justify-between mb-12">
            <div>
              <h1 className="text-3xl mb-2">Bidly</h1>
              <p className="text-gray-600">invoice</p>
            </div>
            <div className="text-right">
              <p className="text-gray-600">Invoice #</p>
              <p>{order.id}</p>
              <p className="text-gray-600 mt-2">Date</p>
              <p>{order.orderDate.toLocaleDateString()}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="mb-2">Bill To:</h3>
              <p>{address.fullName}</p>
              <p className="text-gray-600">{address.addressLine1}</p>
              {address.addressLine2 && <p className="text-gray-600">{address.addressLine2}</p>}
              <p className="text-gray-600">{address.city}, {address.state} {address.zipCode}</p>
            </div>
            <div>
              <h3 className="mb-2">From:</h3>
              <p>Bidly Inc.</p>
              <p className="text-gray-600">123 Market Street</p>
              <p className="text-gray-600">San Francisco, CA 94103</p>
              <p className="text-gray-600">support@bidly.com</p>
            </div>
          </div>

          <table className="w-full mb-12">
            <thead className="border-b-2">
              <tr>
                <th className="text-left py-4">Description</th>
                <th className="text-right py-4">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-4">{order.auctionTitle}</td>
                <td className="text-right py-4">{formatCurrency(order.amount)}</td>
              </tr>
              <tr className="border-b">
                <td className="py-4">Shipping</td>
                <td className="text-right py-4">{formatCurrency(0)}</td>
              </tr>
            </tbody>
            <tfoot>
              <tr className="border-t-2">
                <td className="py-4 text-right">
                  <strong>Total</strong>
                </td>
                <td className="text-right py-4">
                  <strong className="text-xl">{formatCurrency(order.amount)}</strong>
                </td>
              </tr>
            </tfoot>
          </table>

          <div className="text-center text-gray-600 text-sm">
            <p>Thank you for your business!</p>
            <p className="mt-2">For questions, contact us at support@bidly.com</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
