import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { Card } from './ui/card';
import { Button } from './ui/button';

export function EventsSection() {
  const events = [
    {
      id: 'ramadan-2025',
      title: 'রমজান দান কর্মসূচি ২০২৫',
      description: 'গত রমজানে ২০০+ পরিবারের মাঝে খাদ্য সামগ্রী ও আর্থিক সহায়তা প্রদান করা হয়েছে।',
      date: 'মার্চ - এপ্রিল ২০২৫',
      location: 'ঢাকা, চট্টগ্রাম',
      beneficiaries: '২০০+ পরিবার',
      status: 'সম্পন্ন',
    },
    {
      id: 'ramadan-2026',
      title: 'রমজান দান কর্মসূচি ২০২৬',
      description: 'এই রমজানে আমরা আরও বেশি পরিবারের পাশে দাঁড়াতে প্রস্তুত। আপনিও এগিয়ে আসুন।',
      date: 'মার্চ - এপ্রিল ২০২৬',
      location: 'সারাদেশ',
      beneficiaries: 'লক্ষ্য: ৫০০+ পরিবার',
      status: 'চলমান',
    },
    {
      id: 'winter-2025',
      title: 'শীতবস্ত্র বিতরণ',
      description: 'শীতকালে দরিদ্র মানুষদের মাঝে উষ্ণ কম্বল ও শীতবস্ত্র বিতরণ করা হয়।',
      date: 'ডিসেম্বর ২০২৫ - জানুয়ারি ২০২৬',
      location: 'উত্তরবঙ্গ',
      beneficiaries: '১৫০+ পরিবার',
      status: 'সম্পন্ন',
    },
  ];

  return (
    <section id="events" className="py-12 md:py-16 bg-gradient-to-br from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            আমাদের কার্যক্রম
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            মানবতার সেবায় আমাদের বিভিন্ন কার্যক্রম
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <Card 
              key={index} 
              className="p-6 hover:shadow-xl transition-all border-2 hover:border-primary/30 flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  event.status === 'চলমান' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {event.status}
                </div>
                <Calendar className="w-5 h-5 text-muted-foreground" />
              </div>

              <h3 className="text-xl font-bold text-foreground mb-3">
                {event.title}
              </h3>

              <p className="text-muted-foreground text-sm mb-4 flex-grow">
                {event.description}
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>{event.beneficiaries}</span>
                </div>
              </div>

              <Link to={`/events/${event.id}`} className="w-full">
                <Button 
                  variant="outline" 
                  className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground group"
                >
                  বিস্তারিত
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            সকল কার্যক্রম দেখুন
          </Button>
        </div>
      </div>
    </section>
  );
}