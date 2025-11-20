import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Users, Gavel, DollarSign, TrendingUp, ArrowRight } from 'lucide-react';
import { formatCurrency } from '@/lib/currency';

export function AdminDashboard() {
  const stats = [
    { label: 'Total Users', value: '12,543', icon: Users, change: '+12%' },
    { label: 'Active Auctions', value: '1,234', icon: Gavel, change: '+8%' },
    { label: 'Revenue (30d)', value: formatCurrency(234_567), icon: DollarSign, change: '+23%' },
    { label: 'Total Bids', value: '45,678', icon: TrendingUp, change: '+15%' }
  ];

  const quickLinks = [
    { path: '/admin/users', label: 'Manage Users', icon: Users },
    { path: '/admin/auctions', label: 'Manage Auctions', icon: Gavel },
    { path: '/admin/payments', label: 'Payments', icon: DollarSign },
    { path: '/admin/reports', label: 'Reports', icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-8">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <span className="text-green-600 text-sm">{stat.change}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl">{stat.value}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {quickLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-blue-600" />
                      <span>{link.label}</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-gray-400" />
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
