import { Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Search, BookOpen, MessageSquare, Mail, HelpCircle } from 'lucide-react';

export function HelpPage() {
  const topics = [
    { icon: '💰', title: 'Bidding', description: 'Learn how to place bids and win auctions' },
    { icon: '📦', title: 'Shipping', description: 'Information about shipping and delivery' },
    { icon: '💳', title: 'Payments', description: 'Payment methods and security' },
    { icon: '🛡️', title: 'Safety', description: 'Stay safe while buying and selling' },
    { icon: '👤', title: 'Account', description: 'Managing your Bidly account' },
    { icon: '📝', title: 'Selling', description: 'How to create and manage auctions' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-6">How can we help you?</h1>
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search for help..."
              className="pl-12 h-14 text-gray-900"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <h2 className="mb-8 text-center">Browse by Topic</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {topics.map((topic) => (
            <Card key={topic.title} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="text-5xl mb-4">{topic.icon}</div>
                <h3 className="mb-2">{topic.title}</h3>
                <p className="text-gray-600 text-sm">{topic.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="max-w-3xl mx-auto">
          <CardContent className="p-8">
            <h2 className="mb-6 text-center">Need More Help?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="mb-2">FAQs</h3>
                <p className="text-sm text-gray-600 mb-4">Find quick answers</p>
                <Button variant="outline" asChild>
                  <Link to="/faq">View FAQs</Link>
                </Button>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="mb-2">Live Chat</h3>
                <p className="text-sm text-gray-600 mb-4">Chat with support</p>
                <Button variant="outline">Start Chat</Button>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="mb-2">Email Us</h3>
                <p className="text-sm text-gray-600 mb-4">Get detailed help</p>
                <Button variant="outline" asChild>
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
