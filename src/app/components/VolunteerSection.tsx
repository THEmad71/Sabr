import { Heart, Users, Mail, Phone, User } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Link } from 'react-router';

export function VolunteerSection() {
  return (
    <section id="volunteer" className="py-12 md:py-16 bg-gradient-to-br from-primary/5 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left Side - Info */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
                <Heart className="w-4 h-4 text-primary" />
                <span className="text-sm text-primary">স্বেচ্ছাসেবক হোন</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                মানবসেবায় যোগ দিন
              </h2>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                আমাদের স্বেচ্ছাসেবক দল মানুষের পাশে দাঁড়ানোর কাজে নিবেদিত। আপনিও এই মহৎ কাজে অংশ নিতে পারেন এবং সমাজে ইতিবাচক পরিবর্তন আনতে পারেন।
              </p>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">টিম ওয়ার্ক</h4>
                    <p className="text-sm text-muted-foreground">একসাথে কাজ করে বড় প্রভাব তৈরি করুন</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                    <Heart className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">সেবার সুযোগ</h4>
                    <p className="text-sm text-muted-foreground">অসহায় মানুষের পাশে দাঁড়ানোর সুযোগ</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                    <Heart className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">আধ্যাত্মিক বৃদ্ধি</h4>
                    <p className="text-sm text-muted-foreground">ইসলামিক মূল্যবোধ বাস্তবায়নের সুযোগ</p>
                  </div>
                </div>
              </div>

              <Button 
                variant="outline" 
                className="border-2 border-primary text-primary hover:bg-primary hover:text-white"
                asChild
              >
                <Link to="/volunteer">সম্পূর্ণ ফর্ম দেখুন</Link>
              </Button>
            </div>

            {/* Right Side - Form */}
            <Card className="p-6 md:p-8 border-2 border-primary/20 shadow-xl">
              <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
                স্বেচ্ছাসেবক রেজিস্ট্রেশন
              </h3>
              
              <form className="space-y-4">
                <div>
                  <Label htmlFor="name" className="flex items-center gap-2 mb-2">
                    <User className="w-4 h-4" />
                    নাম
                  </Label>
                  <Input 
                    id="name" 
                    placeholder="আপনার পূর্ণ নাম লিখুন" 
                    className="border-2 focus:border-primary"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="flex items-center gap-2 mb-2">
                    <Phone className="w-4 h-4" />
                    ফোন
                  </Label>
                  <Input 
                    id="phone" 
                    type="tel" 
                    placeholder="০১৭xxxxxxxx" 
                    className="border-2 focus:border-primary"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="flex items-center gap-2 mb-2">
                    <Mail className="w-4 h-4" />
                    ইমেইল
                  </Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="example@email.com" 
                    className="border-2 focus:border-primary"
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
                >
                  <Heart className="w-5 h-5" />
                  স্বেচ্ছাসেবক হোন
                </Button>
              </form>

              <p className="text-xs text-center text-muted-foreground mt-4">
                আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}