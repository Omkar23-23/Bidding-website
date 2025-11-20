import { DashboardLayout } from '../components/DashboardLayout';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Gavel, Trophy, Heart, MessageSquare, Settings } from 'lucide-react';
import { formatCurrency } from '@/lib/currency';

export function NotificationsPage() {
  const notifications = [
    { id: 1, type: 'bid', title: 'You\'ve been outbid!', message: 'Someone placed a higher bid on "Vintage Rolex Watch"', time: '5 minutes ago', isRead: false },
    { id: 2, type: 'won', title: 'Congratulations!', message: 'You won the auction for "Louis Vuitton Handbag"', time: '1 hour ago', isRead: false },
    { id: 3, type: 'favorite', title: 'Price Drop Alert', message: 'An item in your watchlist dropped in price', time: '3 hours ago', isRead: true },
    { id: 4, type: 'message', title: 'New Message', message: 'Seller responded to your question', time: '5 hours ago', isRead: true },
    { id: 5, type: 'bid', title: 'Bid Confirmation', message: `Your bid of ${formatCurrency(2200)} was placed successfully`, time: '1 day ago', isRead: true }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'bid': return Gavel;
      case 'won': return Trophy;
      case 'favorite': return Heart;
      case 'message': return MessageSquare;
      default: return Settings;
    }
  };

  return (
    <DashboardLayout>
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1>Notifications</h1>
          <Button variant="outline" size="sm">Mark All as Read</Button>
        </div>

        <div className="space-y-3">
          {notifications.map(notification => {
            const Icon = getIcon(notification.type);
            return (
              <Card key={notification.id} className={notification.isRead ? 'bg-white' : 'bg-blue-50 border-blue-200'}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3>{notification.title}</h3>
                        {!notification.isRead && <Badge>New</Badge>}
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{notification.message}</p>
                      <p className="text-xs text-gray-500">{notification.time}</p>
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
