import { Target, TrendingUp } from 'lucide-react';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Button } from './ui/button';

export function CampaignProgress() {
  const goalAmount = 50000;
  const collectedAmount = 32500;
  const remainingAmount = goalAmount - collectedAmount;
  const progressPercentage = (collectedAmount / goalAmount) * 100;

  return (
    <section className="py-12 md:py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <Card className="p-6 md:p-8 shadow-xl border-2 border-primary/10">
            <div className="flex items-start gap-3 mb-6">
              <div className="p-3 bg-primary rounded-lg">
                <Target className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  রমজান সহায়তা ২০২৬
                </h3>
                <p className="text-muted-foreground">
                  আসন্ন রমজানে অসহায় পরিবারগুলোকে সহায়তা প্রদান
                </p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <Progress value={progressPercentage} className="h-3" />
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <div className="text-sm text-muted-foreground mb-1">লক্ষ্যমাত্রা</div>
                  <div className="text-xl font-bold text-foreground">৳ {goalAmount.toLocaleString('bn-BD')}</div>
                </div>
                <div className="p-4 bg-primary/10 rounded-lg">
                  <div className="text-sm text-muted-foreground mb-1">সংগৃহীত</div>
                  <div className="text-xl font-bold text-primary">৳ {collectedAmount.toLocaleString('bn-BD')}</div>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <div className="text-sm text-muted-foreground mb-1">অবশিষ্ট</div>
                  <div className="text-xl font-bold text-foreground">৳ {remainingAmount.toLocaleString('bn-BD')}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button className="flex-1 bg-primary hover:bg-primary/90">
                <TrendingUp className="w-4 h-4 mr-2" />
                বিস্তারিত দেখুন
              </Button>
              <Button variant="outline" className="flex-1 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                এখনই দান করুন
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
