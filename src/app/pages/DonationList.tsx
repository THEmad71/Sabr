import { Shield, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { DonationSummaryCards } from '../components/DonationSummaryCards';
import { DonationTable } from '../components/DonationTable';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export function DonationList() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="py-12 md:py-16 pt-28">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <div className="mb-6">
            <Link to="/">
              <Button 
                variant="ghost" 
                className="gap-2 text-muted-foreground hover:text-primary"
              >
                <ArrowLeft className="w-4 h-4" />
                হোম পেজে ফিরুন
              </Button>
            </Link>
          </div>

          {/* Page Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary">সম্পূর্ণ স্বচ্ছতা</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              দানকারীদের সম্পূর্ণ তালিকা
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              আমাদের প্রতি আপনার বিশ্বাসের জন্য ধন্যবাদ। এখানে আমাদের সকল দাতাদের তালিকা স্বচ্ছভাবে প্রকাশ করা হয়েছে।
            </p>
          </div>

          {/* Summary Cards */}
          <DonationSummaryCards />

          {/* Donation Table */}
          <DonationTable />

          {/* Trust Message */}
          <Card className="mt-12 p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20">
            <div className="max-w-3xl mx-auto text-center">
              <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
              <p className="text-lg text-foreground leading-relaxed">
                <span className="font-bold text-primary">Sabr</span> বিশ্বাস করে দানের অর্থ একটি আমানত, তাই প্রতিটি দানের তথ্য স্বচ্ছভাবে প্রকাশ করা হয়। আপনার প্রতিটি টাকা সঠিক জায়গায় পৌঁছানোর নিশ্চয়তা আমরা দিই।
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  সম্পূর্ণ হিসাব দেখুন
                </Button>
                <Button variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  রিপোর্ট ডাউনলোড করুন
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}