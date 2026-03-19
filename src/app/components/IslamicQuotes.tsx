import { Quote } from 'lucide-react';
import { Card } from './ui/card';

export function IslamicQuotes() {
  const quotes = [
    {
      text: 'যে ব্যক্তি তার ভাইয়ের প্রয়োজন পূরণে সহায়তা করে, আল্লাহ তার প্রয়োজন পূরণ করেন।',
      source: 'সহীহ বুখারী',
    },
    {
      text: 'সদকা সম্পদ কমায় না; ক্ষমার মাধ্যমে আল্লাহ বান্দার সম্মান বৃদ্ধি করেন।',
      source: 'সহীহ মুসলিম',
    },
    {
      text: 'ধৈর্য ঈমানের অর্ধেক। যারা ধৈর্য ধারণ করে তাদের সাথে আল্লাহ আছেন।',
      source: 'আল-কুরআন',
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              ইসলামিক দিকনির্দেশনা
            </h2>
            <p className="text-muted-foreground">
              দান ও ধৈর্য সম্পর্কে কুরআন ও হাদিসের আলো
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quotes.map((quote, index) => (
              <Card 
                key={index} 
                className="p-6 bg-white hover:shadow-xl transition-all border-2 hover:border-secondary/50 relative overflow-hidden"
              >
                <div className="absolute top-4 right-4 opacity-10">
                  <Quote className="w-16 h-16 text-primary" />
                </div>
                <div className="relative z-10">
                  <Quote className="w-8 h-8 text-secondary mb-4" />
                  <p className="text-foreground mb-6 leading-relaxed min-h-[120px]">
                    {quote.text}
                  </p>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-primary font-semibold">— {quote.source}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
