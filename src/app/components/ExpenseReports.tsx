import { FileText, Download, Eye, Shield } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

export function ExpenseReports() {
  const reports = [
    {
      title: 'মাসিক আর্থিক রিপোর্ট - ফেব্রুয়ারি ২০২৬',
      date: '১ মার্চ ২০২৬',
      type: 'মাসিক রিপোর্ট',
      size: '২.৫ MB',
    },
    {
      title: 'রমজান ২০২৫ সম্পূর্ণ হিসাব',
      date: '১৫ মে ২০২৫',
      type: 'কার্যক্রম রিপোর্ট',
      size: '৪.২ MB',
    },
    {
      title: 'শীতবস্ত্র বিতরণ ব্যয় বিবরণী',
      date: '১০ ফেব্রুয়ারি ২০২৬',
      type: 'কার্যক্রম রিপোর্ট',
      size: '১.৮ MB',
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">বিশ্বস্ত ও যাচাইযোগ্য</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            রিপোর্ট ও প্রমাণপত্র
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            সকল খরচের রসিদ, রিপোর্ট এবং বিস্তারিত হিসাব এখানে পাবেন
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 gap-4 mb-8">
            {reports.map((report, index) => (
              <Card 
                key={index} 
                className="p-6 hover:shadow-lg transition-all border-2 hover:border-primary/20"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg shrink-0">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">
                        {report.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                        <span>{report.date}</span>
                        <span>•</span>
                        <span className="px-2 py-0.5 bg-muted rounded-full text-xs">
                          {report.type}
                        </span>
                        <span>•</span>
                        <span>{report.size}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button variant="outline" size="sm" className="gap-2">
                      <Eye className="w-4 h-4" />
                      <span className="hidden sm:inline">দেখুন</span>
                    </Button>
                    <Button size="sm" className="bg-primary hover:bg-primary/90 gap-2">
                      <Download className="w-4 h-4" />
                      <span className="hidden sm:inline">ডাউনলোড</span>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 text-center bg-gradient-to-br from-primary/5 to-primary/10 border-2 border-primary/20">
              <FileText className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                সম্পূর্ণ হিসাব
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                প্রতিটি লেনদেনের বিস্তারিত তথ্য এবং প্রমাণপত্র
              </p>
              <Button className="w-full bg-primary hover:bg-primary/90">
                সম্পূর্ণ হিসাব দেখুন
              </Button>
            </Card>

            <Card className="p-6 text-center bg-gradient-to-br from-secondary/5 to-secondary/10 border-2 border-secondary/20">
              <Shield className="w-12 h-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                রিপোর্ট আর্কাইভ
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                পূর্ববর্তী সকল মাসের রিপোর্ট ও ডকুমেন্ট
              </p>
              <Button 
                variant="outline" 
                className="w-full border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
              >
                আর্কাইভ দেখুন
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
