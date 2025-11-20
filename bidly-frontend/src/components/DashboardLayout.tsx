import { Link, useLocation } from 'react-router-dom';
import { ReactNode } from 'react';
import { 
  LayoutDashboard, 
  Gavel, 
  Trophy, 
  Heart, 
  Bell, 
  User, 
  MapPin, 
  ShoppingBag,
  Package
} from 'lucide-react';

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/dashboard/bids', icon: Gavel, label: 'My Bids' },
    { path: '/dashboard/won', icon: Trophy, label: 'Won Auctions' },
    { path: '/dashboard/favorites', icon: Heart, label: 'Favorites' },
    { path: '/dashboard/orders', icon: ShoppingBag, label: 'My Orders' },
    { path: '/dashboard/notifications', icon: Bell, label: 'Notifications' },
    { path: '/dashboard/addresses', icon: MapPin, label: 'Addresses' },
    { path: '/dashboard/profile', icon: User, label: 'Profile' },
    { path: '/sell/listings', icon: Package, label: 'My Listings' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-4 sticky top-24">
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-600'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
