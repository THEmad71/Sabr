import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/card';
import { Target, Eye, Heart, Users, Calendar, BookOpen } from 'lucide-react';

export function About() {
  const workAreas = [
    {
      icon: Heart,
      title: 'দান কার্যক্রম',
      description: 'নিয়মিত দরিদ্র পরিবারগুলোকে খাদ্য ও অর্থ সহায়তা প্রদান',
    },
    {
      icon: Calendar,
      title: 'রমজান সহায়তা',
      description: 'রমজান মাসে ইফতার বিতরণ এবং জাকাত বিতরণ কার্যক্রম',
    },
    {
      icon: Users,
      title: 'দরিদ্রদের সাহায্য',
      description: 'দরিদ্র ও অসহায়দের জন্য নিয়মিত সহায়তা প্রদান',
    },
    {
      icon: BookOpen,
      title: 'ইসলামিক রিমাইন্ডার',
      description: 'ইসলামিক শিক্ষা ও মূল্যবোধ প্রচার',
    },
  ];

  const stats = [
    { value: '৪৩০+', label: 'পরিবার' },
    { value: '১২+', label: 'কার্যক্রম' },
    { value: '৮০+', label: 'স্বেচ্ছাসেবক' },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Page Header */}
        <section className="py-16 md:py-20 bg-gradient-to-br from-primary to-primary/80">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              আমাদের পরিচিতি
            </h1>
            <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
              স্বচ্ছতা এবং ইসলামিক মূল্যবোধের সাথে মানবসেবায় নিবেদিত
            </p>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-lg leading-relaxed text-foreground/80">
                <strong className="text-primary">Sabr</strong> একটি অলাভজনক ইসলামিক দাতব্য সংস্থা যা দরিদ্র ও অসহায় মানুষদের সেবায় নিয়োজিত। 
                আমরা বিশ্বাস করি যে প্রতিটি মানুষের মর্যাদার সাথে বেঁচে থাকার অধিকার রয়েছে। 
                আল্লাহর সন্তুষ্টি অর্জনের লক্ষ্যে আমরা সততা, স্বচ্ছতা এবং দায়বদ্ধতার সাথে কাজ করি। 
                প্রতিটি টাকার হিসাব আমরা জনগণের কাছে উপস্থাপন করি।
              </p>
            </div>
          </div>
        </section>

        {/* Mission and Vision */}
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
              আমাদের লক্ষ্য ও দৃষ্টিভঙ্গি
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Mission Card */}
              <Card className="p-8 hover:shadow-lg transition-shadow border-2 hover:border-primary/30">
                <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 mx-auto">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-center text-primary mb-4">
                  আমাদের লক্ষ্য
                </h3>
                <p className="text-foreground/80 leading-relaxed">
                  দরিদ্র ও অসহায় মানুষদের পাশে দাঁড়িয়ে তাদের মৌলিক চাহিদা পূরণে সহায়তা করা। 
                  স্বচ্ছতা এবং জবাবদিহিতার মাধ্যমে দাতা ও গ্রহীতার মধ্যে বিশ্বাস স্থাপন করা। 
                  ইসলামিক মূল্যবোধ অনুসরণ করে সমাজে ইতিবাচক পরিবর্তন আনা।
                </p>
              </Card>

              {/* Vision Card */}
              <Card className="p-8 hover:shadow-lg transition-shadow border-2 hover:border-primary/30">
                <div className="flex items-center justify-center w-16 h-16 bg-secondary/20 rounded-full mb-6 mx-auto">
                  <Eye className="w-8 h-8 text-secondary-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-center text-primary mb-4">
                  আমাদের দৃষ্টিভঙ্গি
                </h3>
                <p className="text-foreground/80 leading-relaxed">
                  একটি সমাজ গড়া যেখানে কেউ ক্ষুধার্ত থাকবে না এবং সবাই মর্যাদার সাথে বেঁচে থাকতে পারবে। 
                  দাতব্য কাজে স্বচ্ছতা এবং প্রযুক্তির ব্যবহারের মাধ্যমে একটি আদর্শ মডেল তৈরি করা। 
                  মানবতার সেবায় নিবেদিত একটি শক্তিশালী স্বেচ্ছাসেবক কমিউনিটি গঠন করা।
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Our Work */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                আমরা যা করি
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                বিভিন্ন ক্ষেত্র��� মানুষের সেবায় আমাদের কার্যক্রম
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {workAreas.map((area, index) => {
                const Icon = area.icon;
                return (
                  <Card 
                    key={index}
                    className="p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1 border-2 hover:border-primary/20"
                  >
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-bold text-foreground mb-2">
                      {area.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {area.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="py-12 md:py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                আমাদের অর্জন
              </h2>
              <p className="text-muted-foreground">
                আল্লাহর রহমতে আমাদের যাত্রার কিছু পরিসংখ্যান
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-5xl md:text-6xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-lg text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Message */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
                <Heart className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                আমাদের প্রতিশ্রুতি
              </h2>
              <p className="text-lg leading-relaxed text-foreground/80 mb-8">
                Sabr মানবতার সেবা এবং স্বচ্ছতার সাথে কাজ করার প্রতিশ্রুতি দেয়। 
                আমরা প্রতিটি দানকারীর বিশ্বাসকে সম্মান করি এবং প্রতিটি টাকার সঠিক ব্যবহার নিশ্চিত করি। 
                আপনার সহযোগিতায় আমরা আরও অনেক পরিবারের পাশে দাঁড়াতে চাই।
              </p>
              <div className="inline-block px-6 py-3 bg-primary/5 rounded-lg border-2 border-primary/20">
                <p className="text-primary font-bold">
                  "নিশ্চয়ই আল্লাহ সৎকর্মশীলদের ভালোবাসেন" - সূরা বাকারা
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}