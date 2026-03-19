import { Wallet, TrendingDown, PiggyBank, FileText, Eye } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import { Link } from 'react-router';

export function TransparencyDashboard() {
  const summaryData = [
    {
      icon: Wallet,
      label: 'মোট সংগ্রহ',
      value: '৳ ৩০,৫০০',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: TrendingDown,
      label: 'মোট ব্যয়',
      value: '৳ ২৪,২০০',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      icon: PiggyBank,
      label: 'বর্তমান ফান্ড',
      value: '৳ ৬,৩০০',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
  ];

  const expenseData = [
    { name: 'খাদ্য সহায়তা', value: 12000, color: '#0f5132' },
    { name: 'চিকিৎসা সহায়তা', value: 6000, color: '#1d7a52' },
    { name: 'শিক্ষা সহায়তা', value: 4200, color: '#d4af37' },
    { name: 'জরুরি সাহায্য', value: 2000, color: '#e8dbb6' },
  ];

  const recentDonations = [
    { name: 'আব্দুল্লাহ', amount: 500, date: '১২ মার্চ ২০২৬' },
    { name: 'ফাতিমা', amount: 1000, date: '১১ মার্চ ২০২৬' },
    { name: 'মুহাম্মদ', amount: 750, date: '১০ মার্চ ২০২৬' },
    { name: 'আয়েশা', amount: 2000, date: '৯ মার্চ ২০২৬' },
  ];

  return (
    <section id="transparency" className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Eye className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">সম্পূর্ণ স্বচ্ছতা</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            স্বচ্ছতা ড্যাশবোর্ড
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            আপনার দানের প্রতিটি টাকা কোথায় খরচ হচ্ছে তা এক নজরে দেখুন
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {summaryData.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card key={index} className="p-6 border-2 hover:border-primary/20 transition-all hover:shadow-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">{item.label}</p>
                    <p className={`text-3xl font-bold ${item.color}`}>{item.value}</p>
                  </div>
                  <div className={`p-3 ${item.bgColor} rounded-lg`}>
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Expense Breakdown */}
          <Card className="p-6">
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              ব্যয়ের বিস্তারিত
            </h3>
            <div className="h-64" style={{ minHeight: '256px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.name}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {expenseData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {expenseData.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <span className="font-semibold">৳ {item.value.toLocaleString('bn-BD')}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Donations */}
          <Card className="p-6">
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Wallet className="w-5 h-5 text-primary" />
              সাম্প্রতিক দান
            </h3>
            <div className="space-y-4">
              {recentDonations.map((donation, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div>
                    <p className="font-semibold text-foreground">{donation.name}</p>
                    <p className="text-sm text-muted-foreground">{donation.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">৳ {donation.amount.toLocaleString('bn-BD')}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/donations">
              <Button variant="outline" className="w-full mt-6 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                সম্পূর্ণ তালিকা দেখুন
              </Button>
            </Link>
          </Card>
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            সম্পূর্ণ হিসাব দেখুন
          </Button>
        </div>
      </div>
    </section>
  );
}