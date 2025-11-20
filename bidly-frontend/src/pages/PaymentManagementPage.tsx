import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { DollarSign, CreditCard, TrendingUp } from 'lucide-react';
import { formatCurrency } from '@/lib/currency';

export function PaymentManagementPage() {
  const transactions = [
    { id: 'TXN001', user: 'John Doe', amount: 2500, status: 'completed', date: '2024-11-15' },
    { id: 'TXN002', user: 'Jane Smith', amount: 1800, status: 'pending', date: '2024-11-16' },
    { id: 'TXN003', user: 'Bob Johnson', amount: 3200, status: 'completed', date: '2024-11-16' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-6">Payment Management</h1>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
                  <p className="text-2xl">{formatCurrency(234_567)}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Transactions</p>
                  <p className="text-2xl">1,543</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <CreditCard className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Growth</p>
                  <p className="text-2xl">+23%</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-6">
            <h3 className="mb-6">Recent Transactions</h3>
            <div className="space-y-4">
              {transactions.map(txn => (
                <div key={txn.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <div className="mb-1">{txn.id}</div>
                    <div className="text-sm text-gray-500">{txn.user}</div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div>{formatCurrency(txn.amount)}</div>
                      <div className="text-sm text-gray-500">{txn.date}</div>
                    </div>
                    <Badge variant={txn.status === 'completed' ? 'default' : 'secondary'}>
                      {txn.status}
                    </Badge>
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
