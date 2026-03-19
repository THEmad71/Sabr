import { ImageIcon } from 'lucide-react';
import { Card } from './ui/card';

export function EventPhotoGallery() {
  const photos = Array(6).fill('');

  return (
    <Card className="p-6 md:p-8 border-2">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-primary/10 rounded-lg">
          <ImageIcon className="w-6 h-6 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">কার্যক্রমের ছবি</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {photos.map((photo, index) => (
          <div 
            key={index}
            className="aspect-video rounded-lg overflow-hidden bg-muted/30 hover:scale-105 transition-transform cursor-pointer group"
          >
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <div className="text-center">
                <ImageIcon className="w-12 h-12 text-muted-foreground/30 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">ছবি {index + 1}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-sm text-muted-foreground text-center mt-6">
        কার্যক্রমের সময় তোলা ছবিগুলো আমাদের স্বচ্ছতা ও কাজের প্রমাণ হিসেবে সংরক্ষিত রয়েছে।
      </p>
    </Card>
  );
}