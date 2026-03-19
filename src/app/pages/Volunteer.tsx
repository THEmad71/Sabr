import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { 
  Heart, 
  Users, 
  Award, 
  Sparkles, 
  Send,
  CheckCircle2,
  UserPlus,
  Calendar,
  Package
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

export function Volunteer() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    interests: [] as string[],
    availability: '',
    experience: '',
  });

  const benefits = [
    {
      icon: Heart,
      title: 'মানুষের সেবা করার সুযোগ',
      description: 'অসহায় ও দরিদ্র মানুষের পাশে দাঁড়িয়ে তাদের জীবনে পরিবর্তন আনুন',
    },
    {
      icon: Sparkles,
      title: 'সওয়াব অর্জনের সুযোগ',
      description: 'আল্লাহর সন্তুষ্টি অর্জন করুন মানবসেবার মাধ্যমে',
    },
    {
      icon: Award,
      title: 'নতুন অভিজ্ঞতা ও দক্ষতা',
      description: 'বিভিন্ন কার্যক্রমে অংশগ্রহণ করে নতুন দক্ষতা অর্জন করুন',
    },
    {
      icon: Users,
      title: 'ভালো কমিউনিটির অংশ',
      description: 'সমমনা মানুষদের সাথে পরিচিত হন এবং একটি পরিবারের অংশ হোন',
    },
  ];

  const interestOptions = [
    'খাদ্য বিতরণ',
    'ইভেন্ট ম্যানেজমেন্ট',
    'ফান্ড রেইজিং',
    'অনলাইন কাজ (design/social media)',
  ];

  const availabilityOptions = [
    'সপ্তাহান্তে (শুক্র-শনি)',
    'যেকোনো সময়',
    'নির্দিষ্ট সময়ে',
  ];

  const processSteps = [
    {
      icon: Send,
      title: 'আবেদন জমা দিন',
      description: 'নিচের ফর্মটি পূরণ করে আপনার আগ্রহ জানান',
    },
    {
      icon: UserPlus,
      title: 'যোগাযোগ পাবেন',
      description: 'আমাদের টিম ২৪-৪৮ ঘণ্টা��� মধ্যে আপনার সাথে যোগাযোগ করবে',
    },
    {
      icon: CheckCircle2,
      title: 'কার্যক্রমে যুক্ত হন',
      description: 'আপনাকে আমাদের চলমান কার্যক্রমে যুক্ত করা হবে',
    },
  ];

  const handleInterestChange = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('ধন্যবাদ! আপনার আবেদন গ্রহণ করা হয়েছে। শীঘ্রই আমরা যোগাযোগ করব।');
    setFormData({
      name: '',
      phone: '',
      email: '',
      address: '',
      interests: [],
      availability: '',
      experience: '',
    });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Page Header */}
        <section className="py-16 md:py-20 bg-gradient-to-br from-primary to-primary/80">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              স্বেচ্ছাসেবক হিসেবে যুক্ত হোন
            </h1>
            <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
              আপনার সময় ও পরিশ্রম দিয়ে আপনি কারো জীবনে পরিবর্তন আনতে পারেন
            </p>
          </div>
        </section>

        {/* Intro Section */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Users className="w-16 h-16 text-primary mx-auto mb-6" />
              <p className="text-lg leading-relaxed text-foreground/80">
                <strong className="text-primary">Sabr</strong> এর সাথে স্বেচ্ছাসেবক হিসেবে যুক্ত হয়ে অসহায় মানুষের পাশে দাঁড়ান এবং মানবতার সেবায় অংশ নিন। 
                আপনার ছোট একটি পদক্ষেপ অনেক পরিবারের জীবনে বড় পরিবর্তন আনতে পারে। 
                আসুন একসাথে একটি সুন্দর সমাজ গড়ি��
              </p>
            </div>
          </div>
        </section>

        {/* Why Join Section */}
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                কেন যুক্ত হবেন?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                স্বেচ্ছাসেবক হিসেবে আপনি পাবেন অনেক কিছু
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <Card 
                    key={index}
                    className="p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1 border-2 hover:border-primary/20"
                  >
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-bold text-foreground mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Volunteer Form */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  আবেদন ফর্ম
                </h2>
                <p className="text-muted-foreground">
                  নিচের তথ্যগুলো পূরণ করে আমাদের স্বেচ্ছাসেবক টিমে যুক্ত হন
                </p>
              </div>

              <Card className="p-6 md:p-8 border-2">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-base">নাম *</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="আপনার পূর্ণ নাম লিখুন"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="border-2 h-12"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-base">ফোন নাম্বার *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="০১৭XXXXXXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="border-2 h-12"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-base">ইমেইল (ঐচ্ছিক)</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="border-2 h-12"
                    />
                  </div>

                  {/* Address */}
                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-base">ঠিকানা (জেলা/শহর) *</Label>
                    <Input
                      id="address"
                      type="text"
                      placeholder="যেমন: ঢাকা, চট্টগ্রাম"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      required
                      className="border-2 h-12"
                    />
                  </div>

                  {/* Interests */}
                  <div className="space-y-3">
                    <Label className="text-base">আপনি কোন কাজ করতে আগ্রহী? *</Label>
                    <div className="space-y-2">
                      {interestOptions.map((option) => (
                        <label
                          key={option}
                          className="flex items-center gap-3 p-4 border-2 border-border rounded-lg cursor-pointer hover:border-primary/50 transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={formData.interests.includes(option)}
                            onChange={() => handleInterestChange(option)}
                            className="w-5 h-5 text-primary rounded border-2 border-border focus:ring-primary focus:ring-2"
                          />
                          <span className="text-foreground">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Availability */}
                  <div className="space-y-3">
                    <Label className="text-base">আপনি কোন সময় দিতে পারবেন? *</Label>
                    <div className="space-y-2">
                      {availabilityOptions.map((option) => (
                        <label
                          key={option}
                          className="flex items-center gap-3 p-4 border-2 border-border rounded-lg cursor-pointer hover:border-primary/50 transition-colors"
                        >
                          <input
                            type="radio"
                            name="availability"
                            value={option}
                            checked={formData.availability === option}
                            onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                            required
                            className="w-5 h-5 text-primary border-2 border-border focus:ring-primary focus:ring-2"
                          />
                          <span className="text-foreground">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Experience */}
                  <div className="space-y-2">
                    <Label htmlFor="experience" className="text-base">পূর্ব অভিজ্ঞতা (ঐচ্ছিক)</Label>
                    <Textarea
                      id="experience"
                      placeholder="আপনার যদি কোনো স্বেচ্ছাসেবা বা সমাজসেবার অভিজ্ঞতা থাকে তাহলে সংক্ষেপে লিখুন"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      rows={4}
                      className="border-2 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button 
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-base"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    স্বেচ্ছাসেবক হিসেবে আবেদন করুন
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </section>

        {/* Process Steps */}
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                ক��ভাবে যুক্ত হবেন?
              </h2>
              <p className="text-muted-foreground">
                তিনটি সহজ ধাপে আমাদের টিমের অংশ হয়ে যান
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="relative">
                    <Card className="p-6 text-center hover:shadow-lg transition-shadow border-2 h-full">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute -top-3 -left-3 w-10 h-10 bg-secondary rounded-full flex items-center justify-center border-4 border-background">
                        <span className="text-lg font-bold text-secondary-foreground">
                          {index + 1}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-3">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </Card>
                    {index < processSteps.length - 1 && (
                      <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/30" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Trust Message */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <Card className="p-8 md:p-10 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                    <Heart className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                    আমাদের প্রতিশ্রুতি
                  </h3>
                  <p className="text-lg leading-relaxed text-foreground/80">
                    <strong className="text-primary">Sabr</strong> এর প্রতিটি কার্যক্রম স্বচ্ছতার সাথে পরিচালিত হয় এবং 
                    সকল স্বেচ্ছাসেবক আমাদের পরিবারের অংশ। আমরা আপনার সময় ও পরিশ্রমকে সম্মান করি 
                    এবং একসাথে মানবতার সেবা করতে চাই।
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  আরও জানুন
                </h2>
                <p className="text-lg text-foreground/80">
                  আমাদের চলমান কার্যক্রম দেখুন অথবা দান করে সহায়তা করুন
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <Card className="p-6 hover:shadow-lg transition-all hover:-translate-y-1 border-2">
                  <Calendar className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    চলমান কার্যক্রম
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    আমাদের বর্তমান কার্যক্রমগুলো দেখুন এবং যুক্ত হন
                  </p>
                  <Button 
                    variant="outline" 
                    className="w-full border-2"
                    asChild
                  >
                    <Link to="/#events">কার্যক্রম দেখুন</Link>
                  </Button>
                </Card>

                <Card className="p-6 hover:shadow-lg transition-all hover:-translate-y-1 border-2 bg-gradient-to-br from-primary/5 to-transparent">
                  <Package className="w-12 h-12 text-secondary-foreground mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    দান করুন
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    আর্থিক সহায়তার মাধ্যমেও আপনি অবদান রাখতে পারেন
                  </p>
                  <Button 
                    className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    asChild
                  >
                    <Link to="/donate">দান করুন</Link>
                  </Button>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Islamic Quote */}
        <section className="py-12 md:py-16 bg-gradient-to-br from-primary to-primary/80">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-xl md:text-2xl text-white font-bold mb-4">
                "যে ব্যক্তি মানুষের প্রতি দয়া করে না, আল্লাহও তার প্রতি দয়া করেন না।"
              </p>
              <p className="text-primary-foreground/90">
                - সহীহ বুখারী
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}