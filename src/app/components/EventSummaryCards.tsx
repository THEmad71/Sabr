import { Wallet, TrendingDown, Users, Heart } from 'lucide-react';
import { Card } from './ui/card';

interface EventSummaryCardsProps {
  totalCollection: number;
  totalExpense: number;
  beneficiaryFamilies: number;
  volunteers: number;
}

export function EventSummaryCards({ 
  totalCollection, 
  totalExpense, 
  beneficiaryFamilies, 
  volunteers 
}: EventSummaryCardsProps) {
  const summaryData = [
    {
      icon: Wallet,
      label: 'মোট সংগ্রহ',
      value: `৳ ${totalCollection.toLocaleString('bn-BD')}`,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: TrendingDown,
      label: 'মোট ব্যয়',
      value: `৳ ${totalExpense.toLocaleString('bn-BD')}`,
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      icon: Users,
      label: 'উপকারভোগী পরিবার',
      value: `${beneficiaryFamilies}+`,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Heart,
      label: 'স্বেচ্ছাসেবক',
      value: volunteers.toString(),
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {summaryData.map((item, index) => {
        const Icon = item.icon;
        return (
          <Card 
            key={index} 
            className="p-6 border-2 hover:border-primary/20 transition-all hover:shadow-lg"
          >
            <div className="flex flex-col items-center text-center">
              <div className={`p-4 ${item.bgColor} rounded-lg mb-4`}>
                <Icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <p className="text-sm text-muted-foreground mb-2">{item.label}</p>
              <p className={`text-2xl md:text-3xl font-bold ${item.color}`}>{item.value}</p>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
