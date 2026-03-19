import { useState } from 'react';
import { Search, Calendar, CreditCard } from 'lucide-react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface Donation {
  id: number;
  name: string;
  amount: number;
  date: string;
  method: string;
}

export function DonationTable() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('all');

  const donations: Donation[] = [
    { id: 1, name: 'Abdullah', amount: 1000, date: '১২ মার্চ ২০২৬', method: 'bKash' },
    { id: 2, name: 'Fatima', amount: 1500, date: '১২ মার্চ ২০২৬', method: 'Bank' },
    { id: 3, name: 'Hasan', amount: 500, date: '১১ মার্চ ২০২৬', method: 'Nagad' },
    { id: 4, name: 'Ayesha', amount: 2000, date: '১১ মার্চ ২০২৬', method: 'bKash' },
    { id: 5, name: 'Anonymous', amount: 200, date: '১০ মার্চ ২০২৬', method: 'bKash' },
    { id: 6, name: 'Muhammad', amount: 750, date: '১০ মার্চ ২০২৬', method: 'Nagad' },
    { id: 7, name: 'Khadija', amount: 1200, date: '৯ মার্চ ২০২৬', method: 'Bank' },
    { id: 8, name: 'Omar', amount: 300, date: '৯ মার্চ ২০২৬', method: 'bKash' },
    { id: 9, name: 'Zainab', amount: 2500, date: '৮ মার্চ ২০২৬', method: 'Bank' },
    { id: 10, name: 'Ali', amount: 600, date: '৮ মার্চ ২০২৬', method: 'Nagad' },
    { id: 11, name: 'Mariam', amount: 1800, date: '৭ মার্চ ২০২৬', method: 'bKash' },
    { id: 12, name: 'Ibrahim', amount: 400, date: '৭ মার্চ ২০২৬', method: 'bKash' },
    { id: 13, name: 'Ruqayyah', amount: 900, date: '৬ মার্চ ২০২৬', method: 'Nagad' },
    { id: 14, name: 'Yusuf', amount: 1500, date: '৬ মার্চ ২০২৬', method: 'Bank' },
    { id: 15, name: 'Hafsa', amount: 350, date: '৫ মার্চ ২০২৬', method: 'bKash' },
    { id: 16, name: 'Anonymous', amount: 800, date: '৫ মার্চ ২০২৬', method: 'bKash' },
    { id: 17, name: 'Bilal', amount: 1100, date: '৪ মার্চ ২০২৬', method: 'Nagad' },
    { id: 18, name: 'Safiya', amount: 650, date: '৪ মার্চ ২০২৬', method: 'bKash' },
    { id: 19, name: 'Hamza', amount: 2200, date: '৩ মার্চ ২০২৬', method: 'Bank' },
    { id: 20, name: 'Sumaya', amount: 450, date: '৩ মার্চ ২০২৬', method: 'Nagad' },
  ];

  const filteredDonations = donations.filter(donation => {
    const matchesSearch = donation.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'bKash':
        return 'bg-pink-100 text-pink-700 border-pink-200';
      case 'Nagad':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Bank':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div>
      {/* Search and Filter */}
      <Card className="p-6 mb-6 border-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="search" className="flex items-center gap-2 mb-2">
              <Search className="w-4 h-4" />
              দাতা খুঁজুন
            </Label>
            <Input
              id="search"
              placeholder="নাম লিখুন..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-2 focus:border-primary"
            />
          </div>
          <div>
            <Label htmlFor="month" className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4" />
              মাস নির্বাচন করুন
            </Label>
            <select
              id="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full px-3 py-2 border-2 rounded-lg focus:border-primary focus:outline-none bg-white"
            >
              <option value="all">সব মাস</option>
              <option value="march">মার্চ ২০২৬</option>
              <option value="february">ফেব্রুয়ারি ২০২৬</option>
              <option value="january">জানুয়ারি ২০২৬</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Desktop Table */}
      <div className="hidden lg:block">
        <Card className="overflow-hidden border-2">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">দাতার নাম</th>
                  <th className="px-6 py-4 text-left font-semibold">দানের পরিমাণ</th>
                  <th className="px-6 py-4 text-left font-semibold">তারিখ</th>
                  <th className="px-6 py-4 text-left font-semibold">মাধ্যম</th>
                </tr>
              </thead>
              <tbody>
                {filteredDonations.map((donation, index) => (
                  <tr 
                    key={donation.id} 
                    className={`border-b border-border hover:bg-muted/30 transition-colors ${
                      index % 2 === 0 ? 'bg-white' : 'bg-muted/20'
                    }`}
                  >
                    <td className="px-6 py-4 font-medium text-foreground">{donation.name}</td>
                    <td className="px-6 py-4 font-bold text-primary">৳ {donation.amount.toLocaleString('bn-BD')}</td>
                    <td className="px-6 py-4 text-muted-foreground">{donation.date}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${getMethodColor(donation.method)}`}>
                        <CreditCard className="w-3 h-3" />
                        {donation.method}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {filteredDonations.map((donation) => (
          <Card key={donation.id} className="p-5 border-2 hover:border-primary/30 transition-all">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-bold text-lg text-foreground mb-1">{donation.name}</h3>
                <p className="text-2xl font-bold text-primary">৳ {donation.amount.toLocaleString('bn-BD')}</p>
              </div>
              <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${getMethodColor(donation.method)}`}>
                <CreditCard className="w-3 h-3" />
                {donation.method}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{donation.date}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Results Count */}
      <div className="mt-6 text-center text-sm text-muted-foreground">
        মোট {filteredDonations.length} টি দান প্রদর্শিত হচ্ছে
      </div>
    </div>
  );
}