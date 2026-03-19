import { Calendar, MapPin, Users } from 'lucide-react';
import { Card } from './ui/card';

interface EventHeaderProps {
  title: string;
  description: string;
  time: string;
  location: string;
  beneficiaries: string;
}

export function EventHeader({ title, description, time, location, beneficiaries }: EventHeaderProps) {
  return (
    <div>
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
        {title}
      </h1>
      
      <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
        {description}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 border-2 hover:border-primary/30 transition-colors">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Calendar className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">সময়</p>
              <p className="font-semibold text-foreground">{time}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 border-2 hover:border-primary/30 transition-colors">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/10 rounded-lg">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">স্থান</p>
              <p className="font-semibold text-foreground">{location}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 border-2 hover:border-primary/30 transition-colors">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">উপকারভোগী</p>
              <p className="font-semibold text-foreground">{beneficiaries}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
