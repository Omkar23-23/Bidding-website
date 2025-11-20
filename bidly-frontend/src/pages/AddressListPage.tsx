import { Link } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { mockAddresses } from '../lib/mockData';
import { Plus, Edit, Trash2, MapPin } from 'lucide-react';

export function AddressListPage() {
  return (
    <DashboardLayout>
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1>Saved Addresses</h1>
          <Button asChild>
            <Link to="/dashboard/addresses/add">
              <Plus className="mr-2 h-4 w-4" />
              Add Address
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {mockAddresses.map(address => (
            <Card key={address.id}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-gray-400" />
                    <h3>{address.fullName}</h3>
                  </div>
                  {address.isDefault && <Badge>Default</Badge>}
                </div>

                <div className="space-y-1 text-gray-600 mb-4">
                  <p>{address.addressLine1}</p>
                  {address.addressLine2 && <p>{address.addressLine2}</p>}
                  <p>{address.city}, {address.state} {address.zipCode}</p>
                  <p>{address.country}</p>
                  <p>{address.phone}</p>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link to={`/dashboard/addresses/edit/${address.id}`}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Link>
                  </Button>
                  <Button variant="ghost" size="sm" className="text-red-600">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
