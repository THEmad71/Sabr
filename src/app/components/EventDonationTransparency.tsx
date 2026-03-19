import { Eye, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { Card } from './ui/card';
import { Button } from './ui/button';

interface Donor {
  name: string;
  amount: number;
}

interface EventDonationTransparencyProps {
  donors: Donor[];
}

export function EventDonationTransparency({ donors }: EventDonationTransparencyProps) {
  return (
    <Card className="p-6 md:p-8 border-2">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-primary/10 rounded-lg">
          <Eye className="w-6 h-6 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">দাতাদের তালিকা</h2>
      </div>

      <div className="space-y-3 mb-6">
        {donors.map((donor, index) => (
          <div 
            key={index}
            className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <span className="font-medium text-foreground">{donor.name}</span>
            <span className="font-bold text-primary">৳ {donor.amount.toLocaleString('bn-BD')}</span>
          </div>
        ))}
      </div>

      <Link to="/donations">
        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
          সম্পূর্ণ তালিকা দেখুন
          <ArrowRight className="w-4 h-4" />
        </Button>
      </Link>
    </Card>
  );
}
