import { Users, Activity, DollarSign, Heart } from 'lucide-react';
import { Card } from './ui/card';

export function ImpactStats() {
  const stats = [
    {
      icon: Users,
      value: '৪৩০+',
      label: 'পরিবার সহায়তা পেয়েছে',
    },
    {
      icon: Activity,
      value: '১২+',
      label: 'কার্যক্রম সম্পন্ন',
    },
    {
      icon: DollarSign,
      value: '৩০,০০০+',
      label: 'টাকা সংগ্রহ',
    },
    {
      icon: Heart,
      value: '৮০+',
      label: 'স্বেচ্ছাসেবক',
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            আমাদের প্রভাব
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            আল্লাহর রহমতে আমরা অনেক মানুষের পাশে দাঁড়াতে পেরেছি
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card 
                key={index} 
                className="p-6 text-center hover:shadow-lg transition-shadow border-2 hover:border-primary/20"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-muted-foreground">
                  {stat.label}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
