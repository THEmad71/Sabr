import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Mail, Phone, MapPin, Facebook, MessageCircle, Send } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const contactInfo = [
    {
      icon: Mail,
      title: 'ইমেইল',
      value: 'info@sabr.org',
      link: 'mailto:info@sabr.org',
    },
    {
      icon: Phone,
      title: 'ফোন / হোয়াটসঅ্যাপ',
      value: '+৮৮০ ১৭১২-৩৪৫৬৭৮',
      link: 'tel:+8801712345678',
    },
    {
      icon: MapPin,
      title: 'ঠিকানা',
      value: 'ঢাকা, বাংলাদেশ',
      link: null,
    },
  ];

  const socialLinks = [
    {
      icon: Facebook,
      name: 'Facebook',
      link: '#',
      color: 'hover:text-blue-600',
    },
    {
      icon: Phone,
      name: 'WhatsApp',
      link: '#',
      color: 'hover:text-green-600',
    },
    {
      icon: MessageCircle,
      name: 'Messenger',
      link: '#',
      color: 'hover:text-blue-500',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('ধন্যবাদ! আপনার বার্তা গ্রহণ করা হয়েছে।');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Page Header */}
        <section className="py-16 md:py-20 bg-gradient-to-br from-primary to-primary/80">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              যোগাযোগ
            </h1>
            <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
              আমরা আপনার যেকোনো প্রশ্ন এবং পরামর্শ শুনতে প্রস্তুত
            </p>
          </div>
        </section>

        {/* Contact Intro */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <p className="text-lg leading-relaxed text-foreground/80">
                আপনার যেকোনো প্রশ্ন, পরামর্শ বা সহযোগিতার জন্য আমাদের সাথে যোগাযোগ করুন। 
                আমরা সবসময় আপনার পাশে আছি।
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <Card 
                    key={index}
                    className="p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1 border-2 hover:border-primary/20"
                  >
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-bold text-foreground mb-2">
                      {info.title}
                    </h3>
                    {info.link ? (
                      <a 
                        href={info.link}
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-muted-foreground">{info.value}</p>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  আমাদের বার্তা পাঠান
                </h2>
                <p className="text-muted-foreground">
                  আপনার বার্তা পাঠিয়ে আমাদের সাথে সরাসরি যোগাযোগ করুন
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
                    <Label htmlFor="email">ইমেইল</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="আপনার ইমেইল লিখুন"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="border-2"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">বার্তা</Label>
                    <Textarea
                      id="message"
                      placeholder="আপনার বার্তা লিখুন"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={6}
                      className="border-2 resize-none"
                    />
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    বার্তা পাঠান
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </section>

        {/* Social Links */}
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                সোশ্যাল মিডিয়ায় আমরা
              </h2>
              <p className="text-muted-foreground mb-8">
                আমাদের সাথে সংযুক্ত থাকুন এবং আমাদের কার্যক্রম সম্পর্কে জানুন
              </p>

              <div className="flex items-center justify-center gap-6">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.link}
                      className={`inline-flex items-center justify-center w-14 h-14 bg-white rounded-full border-2 border-border transition-all hover:scale-110 hover:shadow-lg ${social.color}`}
                      aria-label={social.name}
                    >
                      <Icon className="w-6 h-6" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="p-8 border-2 text-center">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">
                  আমাদের অবস্থান
                </h3>
                <p className="text-muted-foreground mb-4">
                  ঢাকা, বাংলাদেশ
                </p>
                <div className="bg-muted/30 rounded-lg p-12 border-2 border-dashed border-border">
                  <p className="text-muted-foreground">
                    [মানচিত্র এখানে প্��দর্শিত হবে]
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Final Message */}
        <section className="py-12 md:py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                একসাথে আরও ভালো কিছু করি
              </h2>
              <p className="text-lg leading-relaxed text-foreground/80 mb-8">
                আপনার দান, স্বেচ্ছাসেবা বা যেকোনো ধরনের সহযোগিতার জন্য আমাদের সাথে যোগাযোগ করুন। 
                প্রতিটি হাতের সহযোগিতা অসহায়দের জীবনে আলো জ্বালাতে পারে। 
                আসুন একসাথে মানবতার সেবা করি।
              </p>
              <Button 
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                asChild
              >
                <a href="#form">এখনই যোগাযোগ করুন</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}