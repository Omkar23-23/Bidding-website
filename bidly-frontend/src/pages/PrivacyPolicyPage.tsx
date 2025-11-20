import { Card, CardContent } from '../components/ui/card';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'Privacy Policy' }
          ]}
        />

        <div className="mt-6 max-w-4xl mx-auto">
          <Card>
            <CardContent className="p-8 prose max-w-none">
              <h1>Privacy Policy</h1>
              <p className="text-gray-600">Last updated: November 17, 2025</p>

              <h2>1. Information We Collect</h2>
              <p>
                We collect information you provide directly to us when you create an account, place bids, create listings, or contact us for support.
              </p>

              <h3>1.1 Personal Information</h3>
              <p>
                This includes your name, email address, phone number, shipping address, and payment information.
              </p>

              <h3>1.2 Usage Information</h3>
              <p>
                We automatically collect information about your interactions with our platform, including pages viewed, bids placed, and search queries.
              </p>

              <h3>1.3 Device Information</h3>
              <p>
                We collect information about the device you use to access Bidly, including IP address, browser type, and operating system.
              </p>

              <h2>2. How We Use Your Information</h2>
              <p>
                We use the information we collect to:
              </p>
              <ul>
                <li>Provide, maintain, and improve our services</li>
                <li>Process transactions and send related information</li>
                <li>Send you technical notices and support messages</li>
                <li>Respond to your comments and questions</li>
                <li>Detect and prevent fraud and abuse</li>
                <li>Personalize your experience</li>
              </ul>

              <h2>3. Information Sharing</h2>
              <p>
                We do not sell your personal information. We may share your information in the following circumstances:
              </p>

              <h3>3.1 With Other Users</h3>
              <p>
                Your username and bidding activity are visible to other users. Winners' shipping information is shared with sellers.
              </p>

              <h3>3.2 Service Providers</h3>
              <p>
                We share information with third-party service providers who perform services on our behalf, such as payment processing and email delivery.
              </p>

              <h3>3.3 Legal Requirements</h3>
              <p>
                We may disclose information if required by law or in response to legal process.
              </p>

              <h2>4. Data Security</h2>
              <p>
                We use industry-standard security measures to protect your information. However, no method of transmission over the Internet is 100% secure.
              </p>

              <h2>5. Your Rights</h2>
              <p>
                You have the right to:
              </p>
              <ul>
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your information</li>
                <li>Object to processing of your information</li>
                <li>Export your data</li>
              </ul>

              <h2>6. Cookies</h2>
              <p>
                We use cookies and similar tracking technologies to collect information about your browsing activities. You can control cookies through your browser settings.
              </p>

              <h2>7. Children's Privacy</h2>
              <p>
                Our services are not intended for children under 18. We do not knowingly collect information from children.
              </p>

              <h2>8. International Users</h2>
              <p>
                Your information may be transferred to and processed in countries other than your own. By using our services, you consent to such transfers.
              </p>

              <h2>9. Changes to Privacy Policy</h2>
              <p>
                We may update this policy from time to time. We will notify you of any material changes by posting the new policy on this page.
              </p>

              <h2>10. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy, contact us at:
              </p>
              <p>
                Email: privacy@bidly.com<br />
                Phone: 1-800-BIDLY-24<br />
                Address: 123 Market Street, San Francisco, CA 94103
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
