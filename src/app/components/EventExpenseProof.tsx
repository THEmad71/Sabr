import { FileText, Download } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

interface ExpenseDocument {
  title: string;
  type: string;
  size: string;
}

export function EventExpenseProof() {
  const documents: ExpenseDocument[] = [
    { title: 'খাদ্য সামগ্রী ক্রয়ের রসিদ', type: 'PDF', size: '২.৫ MB' },
    { title: 'পরিবহন খরচের বিল', type: 'PDF', size: '১.২ MB' },
    { title: 'প্যাকেজিং খরচের বিবরণ', type: 'PDF', size: '০.৮ MB' },
    { title: 'সম্পূর্ণ হিসাব রিপোর্ট', type: 'PDF', size: '৩.৪ MB' },
  ];

  return (
    <Card className="p-6 md:p-8 border-2 bg-gradient-to-br from-muted/30 to-muted/10">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-secondary/10 rounded-lg">
          <FileText className="w-6 h-6 text-secondary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">ব্যয়ের প্রমাণপত্র</h2>
      </div>

      <p className="text-muted-foreground mb-6">
        স্বচ্ছতা নিশ্চিত করতে আমরা সকল খরচের বিল ও রসিদ সংরক্ষণ করি এবং প্রকাশ্যে প্রদান করি।
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {documents.map((doc, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-white border-2 border-border rounded-lg hover:border-primary/30 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded">
                <FileText className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="font-medium text-foreground text-sm">{doc.title}</p>
                <p className="text-xs text-muted-foreground">{doc.type} • {doc.size}</p>
              </div>
            </div>
            <Button 
              size="sm" 
              variant="ghost" 
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Download className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t-2 border-border">
        <Button 
          className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground gap-2"
          variant="outline"
        >
          <Download className="w-4 h-4" />
          সকল ডকুমেন্ট ডাউনলোড করুন
        </Button>
      </div>
    </Card>
  );
}
