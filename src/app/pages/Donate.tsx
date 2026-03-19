import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Smartphone, Wallet, Building2, Copy, Check, Shield, TrendingUp, Heart } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

export function Donate() {
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    campaign: '',
  });

  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const donationMethods = [
    {
      icon: Smartphone,
      name: 'bKash',
      number: '০১৭১২-৩৪৫৬৭৮',
      accountType: 'ব্যক্তিগত',
      color: 'bg-pink-50 border-pink-200',
      iconColor: 'text-pink-600',
    },
    {
      icon: Wallet,
      name: 'Nagad',
      number: '০১৮১২-৩৪৫৬৭৮',
      accountType: 'ব্যক্তিগত',
      color: 'bg-orange-50 border-orange-200',
      iconColor: 'text-orange-600',
    },
    {
      icon: Building2,
      name: 'ব্যাংক ট্রান্সফার',
      number: 'Account: ১২৩৪৫৬৭৮৯০',
      accountType: 'Bank: ইসলামী ব্যাংক',
      color: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-600',
    },
  ];

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('ধন্যবাদ! আপনার দানের তথ্য গ্রহণ করা হয়েছে।');
    setFormData({ name: '', amount: '', campaign: '' });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Page Header */}
        <section className="py-16 md:py-20 bg-gradient-to-br from-primary to-primary/80">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              দান করুন
            </h1>
            <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
              আপনার দান অসহায়দের জীবনে আশার আলো জ্বালাতে পারে
            </p>
          </div>
        </section>

        {/* Intro Section */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Heart className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                আপনার ছোট দান কারো জীবনে বড় পরিবর্তন আনতে পারে
              </h2>
              <p className="text-lg leading-relaxed text-foreground/80">
                প্রতিটি টাকা সঠিকভাবে ব্যবহার করা হয় এবং সম্পূর্ণ স্বচ্ছতার সাথে হিসাব রাখা হয়। 
                আপনার দান দিয়ে আমরা দরিদ্র পরিবারগুলোকে খাদ্য, চিকিৎসা এবং শিক্ষা সহায়তা প্রদান করি।
              </p>
            </div>
          </div>
        </section>

        {/* Donation Methods */}
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                দানের মাধ্যম
              </h2>
              <p className="text-muted-foreground">
                আপনার সুবিধামত যেকোনো মাধ্যমে দান করুন
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {donationMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <Card 
                    key={index}
                    className={`p-6 hover:shadow-lg transition-all hover:-translate-y-1 border-2 ${method.color}`}
                  >
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full mb-4 ${method.iconColor} bg-white`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {method.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {method.accountType}
                    </p>
                    <div className="bg-white rounded-lg p-3 border-2 border-border mb-3">
                      <p className="font-mono text-foreground font-bold">
                        {method.number}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => handleCopy(method.number, index)}
                    >
                      {copiedIndex === index ? (
                        <>
                          <Check className="w-4 h-4 mr-2" />
                          কপি হয়েছে
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 mr-2" />
                          কপি করুন
                        </>
                      )}
                    </Button>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Donation Form */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  দান করার তথ্য জানান
                </h2>
                <p className="text-muted-foreground">
                  দান করার পর আমাদের জানান যাতে আমরা আপনাকে রশিদ প্রদান করতে পারি
                </p>
              </div>

              <Card className="p-6 md:p-8 border-2">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">নাম</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="আপনার নাম লিখুন"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="border-2"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="amount">দানের পরিমাণ (টাকা)</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="৫০০"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      required
                      className="border-2"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="campaign">কোন কার্যক্রমে দান করছেন</Label>
                    <Input
                      id="campaign"
                      type="text"
                      placeholder="যেমন: রমজান খাদ্য বিতরণ, সাধারণ দান"
                      value={formData.campaign}
                      onChange={(e) => setFormData({ ...formData, campaign: e.target.value })}
                      className="border-2"
                    />
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    দান নিশ্চিত করুন
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="py-12 md:py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <Shield className="w-16 h-16 text-primary mx-auto mb-6" />
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  স্বচ্ছতার প্রতিশ্রুতি
                </h2>
                <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
                  আপনার প্রতিটি টাকার সঠিক ব্যবহার নিশ্চিত করা হয় এবং সম্পূর্ণ হিসাব প্রকাশ করা হয়
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <Card className="p-6 text-center border-2">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">
                    ১০০% স্বচ্ছতা
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    প্রতিটি লেনদেনের হিসাব প্রকাশ করা হয়
                  </p>
                </Card>

                <Card className="p-6 text-center border-2">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">
                    রিয়েল টাইম আপডেট
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    সব কার্যক্রমের লাইভ তথ্য
                  </p>
                </Card>

                <Card className="p-6 text-center border-2">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                    <Check className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">
                    যাচাইযোগ্য রশিদ
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    প্রতিটি খরচের প্রমাণ সংরক্ষিত
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                আমাদের সম্পূর্ণ হিসাব দেখুন
              </h2>
              <p className="text-lg leading-relaxed text-foreground/80 mb-8">
                আমরা প্রতিটি দান এবং খরচের বিস্তারিত রেকর্ড রাখি। 
                আমাদের স্বচ্ছতা ড্যাশবোর্ডে সব তথ্য দেখতে পারবেন।
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  asChild
                >
                  <Link to="/donations">হিসাব দেখুন</Link>
                </Button>
                <Button 
                  variant="outline"
                  className="border-2"
                  asChild
                >
                  <Link to="/#transparency">স্বচ্ছতা ড্যাশবোর্ড</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Quranic Verse */}
        <section className="py-12 md:py-16 bg-gradient-to-br from-primary to-primary/80">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <p className="text-xl md:text-2xl text-white font-bold mb-4">
                "যারা আল্লাহর পথে নিজেদের ধন-সম্পদ ব্যয় করে, তাদের উপমা একটি বীজের মত যা থেকে সাতটি শীষ জন্মায়"
              </p>
              <p className="text-primary-foreground/90">
                - সূরা আল-বাকারা, আয়াত ২৬১
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}