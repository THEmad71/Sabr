import { Users, Wallet, TrendingUp } from 'lucide-react';
import { Card } from './ui/card';

export function DonationSummaryCards() {
  const summaryData = [
    {
      icon: Users,
      label: 'মোট দাতা',
      value: '১৮৫',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Wallet,
      label: 'মোট সংগ্রহ',
      value: '৳ ৩০,৫০০',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: TrendingUp,
      label: 'এই মাসের সংগ্রহ',
      value: '৳ ৮,৭৫০',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {summaryData.map((item, index) => {
        const Icon = item.icon;
        return (
          <Card 
            key={index} 
            className="p-6 border-2 hover:border-primary/20 transition-all hover:shadow-lg"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">{item.label}</p>
                <p className={`text-3xl md:text-4xl font-bold ${item.color}`}>{item.value}</p>
              </div>
              <div className={`p-3 ${item.bgColor} rounded-lg`}>
                <Icon className={`w-6 h-6 ${item.color}`} />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
