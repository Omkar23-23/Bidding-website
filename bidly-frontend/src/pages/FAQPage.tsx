import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Card, CardContent } from '../components/ui/card';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function FAQPage() {
  const faqs = [
    {
      category: 'Bidding',
      questions: [
        { q: 'How do I place a bid?', a: 'To place a bid, simply enter your bid amount in the bid box on the auction page and click the "Place Bid" button. Your bid must be higher than the current bid.' },
        { q: 'Can I retract a bid?', a: 'In most cases, bids are binding and cannot be retracted. However, in certain exceptional circumstances, you may contact support for assistance.' },
        { q: 'What is a proxy bid?', a: 'A proxy bid allows you to set your maximum bid amount. The system will automatically bid on your behalf up to your maximum amount.' }
      ]
    },
    {
      category: 'Payments',
      questions: [
        { q: 'What payment methods do you accept?', a: 'We accept credit cards, debit cards, and bank transfers. All payments are processed securely.' },
        { q: 'When do I need to pay?', a: 'Payment is due within 3 days of winning an auction. You will receive a notification with payment instructions.' },
        { q: 'Are there any fees?', a: 'We charge a small buyer\'s premium (5%) on winning bids to help maintain our platform.' }
      ]
    },
    {
      category: 'Shipping',
      questions: [
        { q: 'How long does shipping take?', a: 'Shipping times vary by seller and location. Most items ship within 2-3 business days after payment.' },
        { q: 'Can I track my order?', a: 'Yes! Once your item ships, you\'ll receive a tracking number via email.' },
        { q: 'What if my item arrives damaged?', a: 'All items are covered by our buyer protection. Contact support within 48 hours of delivery if there are any issues.' }
      ]
    },
    {
      category: 'Selling',
      questions: [
        { q: 'How do I create an auction?', a: 'Click on "Sell" in the navigation menu, then "Create Auction". Fill in the details about your item and upload photos.' },
        { q: 'What are the seller fees?', a: 'We charge a 5% commission on successful sales. There are no listing fees.' },
        { q: 'Can I end an auction early?', a: 'Auctions can only be ended early if there are no bids. Once bidding starts, the auction must run its full duration.' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'Help', path: '/help' },
            { label: 'FAQ' }
          ]}
        />

        <div className="mt-6 mb-8 text-center">
          <h1 className="mb-2">Frequently Asked Questions</h1>
          <p className="text-gray-600">Find answers to common questions about Bidly</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
          {faqs.map((category) => (
            <Card key={category.category}>
              <CardContent className="p-6">
                <h2 className="mb-4">{category.category}</h2>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger>{faq.q}</AccordionTrigger>
                      <AccordionContent>{faq.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
