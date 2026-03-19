import { TrendingDown, Check } from 'lucide-react';
import { Card } from './ui/card';

interface ExpenseItem {
  category: string;
  amount: number;
}

interface ExpenseBreakdownProps {
  expenses: ExpenseItem[];
}

export function ExpenseBreakdown({ expenses }: ExpenseBreakdownProps) {
  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <Card className="p-6 md:p-8 border-2">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-secondary/10 rounded-lg">
          <TrendingDown className="w-6 h-6 text-secondary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">ব্যয়ের বিবরণ</h2>
      </div>

      <div className="space-y-4">
        {expenses.map((item, index) => (
          <div 
            key={index}
            className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-primary" />
              </div>
              <span className="font-medium text-foreground">{item.category}</span>
            </div>
            <span className="font-bold text-primary">৳ {item.amount.toLocaleString('bn-BD')}</span>
          </div>
        ))}

        <div className="mt-6 pt-6 border-t-2 border-border">
          <div className="flex items-center justify-between p-4 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-lg">
            <span className="text-lg font-bold text-foreground">মোট ব্যয়</span>
            <span className="text-2xl font-bold text-secondary">৳ {totalExpense.toLocaleString('bn-BD')}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
