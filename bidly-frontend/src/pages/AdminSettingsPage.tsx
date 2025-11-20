import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Switch } from '../components/ui/switch';
import { toast } from 'sonner@2.0.3';

export function AdminSettingsPage() {
  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-8">Admin Settings</h1>

        <div className="max-w-3xl space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Platform Name</Label>
                <Input defaultValue="Bidly" />
              </div>
              <div className="space-y-2">
                <Label>Support Email</Label>
                <Input defaultValue="support@bidly.com" />
              </div>
              <div className="space-y-2">
                <Label>Commission Rate (%)</Label>
                <Input type="number" defaultValue="5" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Feature Toggles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Allow User Registration', id: 'registration' },
                { label: 'Enable Buy Now Feature', id: 'buyNow' },
                { label: 'Allow Auction Extensions', id: 'extensions' },
                { label: 'Enable Email Notifications', id: 'emails' }
              ].map((toggle) => (
                <div key={toggle.id} className="flex items-center justify-between">
                  <Label htmlFor={toggle.id}>{toggle.label}</Label>
                  <Switch id={toggle.id} defaultChecked />
                </div>
              ))}
            </CardContent>
          </Card>

          <Button size="lg" onClick={handleSave}>
            Save Settings
          </Button>
        </div>
      </div>
    </div>
  );
}
