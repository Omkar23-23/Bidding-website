import { Card, CardContent } from '../components/ui/card';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'Terms and Conditions' }
          ]}
        />

        <div className="mt-6 max-w-4xl mx-auto">
          <Card>
            <CardContent className="p-8 prose max-w-none">
              <h1>Terms and Conditions</h1>
              <p className="text-gray-600">Last updated: November 17, 2025</p>

              <h2>1. Agreement to Terms</h2>
              <p>
                By accessing and using Bidly, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you may not access the service.
              </p>

              <h2>2. Use of Service</h2>
              <p>
                Bidly provides an online auction platform for users to buy and sell items. You must be at least 18 years old to use our services.
              </p>

              <h3>2.1 Account Registration</h3>
              <p>
                You must register for an account to access certain features. You are responsible for maintaining the confidentiality of your account credentials.
              </p>

              <h3>2.2 User Conduct</h3>
              <p>
                Users must not engage in fraudulent activities, post misleading information, or violate any applicable laws.
              </p>

              <h2>3. Bidding and Buying</h2>
              <p>
                All bids are binding contracts. When you place a bid, you agree to complete the transaction if you win the auction.
              </p>

              <h3>3.1 Bid Retraction</h3>
              <p>
                Bids generally cannot be retracted. In exceptional circumstances, contact support for assistance.
              </p>

              <h3>3.2 Payment</h3>
              <p>
                Payment must be made within 3 days of winning an auction. Failure to pay may result in account suspension.
              </p>

              <h2>4. Selling</h2>
              <p>
                Sellers must accurately describe items and fulfill orders promptly after receiving payment.
              </p>

              <h3>4.1 Listing Requirements</h3>
              <p>
                All listings must include accurate descriptions, clear photos, and honest condition reports.
              </p>

              <h3>4.2 Seller Fees</h3>
              <p>
                Bidly charges a 5% commission on successful sales. Fees are automatically deducted from your earnings.
              </p>

              <h2>5. Prohibited Items</h2>
              <p>
                The following items cannot be listed on Bidly: illegal items, counterfeit goods, weapons, dangerous materials, stolen property, and items that violate intellectual property rights.
              </p>

              <h2>6. Dispute Resolution</h2>
              <p>
                In case of disputes between buyers and sellers, Bidly will mediate to reach a fair resolution. Our decision is final.
              </p>

              <h2>7. Limitation of Liability</h2>
              <p>
                Bidly is not responsible for the quality, safety, or legality of items listed. Transactions are between buyers and sellers.
              </p>

              <h2>8. Privacy</h2>
              <p>
                Your use of Bidly is also governed by our Privacy Policy. Please review it to understand our practices.
              </p>

              <h2>9. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Continued use of the service constitutes acceptance of updated terms.
              </p>

              <h2>10. Contact</h2>
              <p>
                For questions about these terms, contact us at legal@bidly.com
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
