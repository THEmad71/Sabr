import { Heart, TrendingUp } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from './ui/button';

export function HeroSection() {
  return (
    <section id="home" className="relative py-16 md:py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-primary rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 border-4 border-secondary rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 border-4 border-primary transform rotate-45"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">ইসলামিক দাতব্য প্রতিষ্ঠান</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            ধৈর্য, দয়া ও মানবতার সেবায় <span className="text-primary">Sabr</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
            Sabr একটি ইসলামিক দাতব্য উদ্যোগ যা অসহায় মানুষদের সহায়তা করে এবং সম্পূর্ণ স্বচ্ছতার সাথে দানের হিসাব রক্ষা করে। আপনার প্রতিটি টাকা সঠিক জায়গায় পৌঁছানোর নিশ্চয়তা আমরা দিই।
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/donations">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 w-full sm:w-auto">
                হিসাব দেখুন
              </Button>
            </Link>
            <a href="#events">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 w-full sm:w-auto"
              >
                কার্যক্রম দেখুন
              </Button>
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span>সম্পূর্ণ স্বচ্ছতা</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Heart className="w-5 h-5 text-primary" />
              <span>ইসলামিক মূল্যবোধ</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span>বিশ্বস্ত সেবা</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}