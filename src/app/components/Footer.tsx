import { Heart, Mail, Phone, MapPin, Facebook } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-primary text-xl font-bold">ص</span>
              </div>
              <span className="text-2xl font-bold">Sabr</span>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              ধৈর্য, দয়া ও মানবতার সেবায় নিবেদিত একটি ইসলামিক দাতব্য প্রতিষ্ঠান।
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">দ্রুত লিংক</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-primary-foreground/80 hover:text-white transition-colors">
                  পরিচিতি
                </Link>
              </li>
              <li>
                <Link to="/#events" className="text-primary-foreground/80 hover:text-white transition-colors">
                  কার্যক্রম
                </Link>
              </li>
              <li>
                <Link to="/donations" className="text-primary-foreground/80 hover:text-white transition-colors">
                  স্বচ্ছতা
                </Link>
              </li>
              <li>
                <Link to="/volunteer" className="text-primary-foreground/80 hover:text-white transition-colors">
                  স্বেচ্ছাসেবক
                </Link>
              </li>
              <li>
                <Link to="/donate" className="text-primary-foreground/80 hover:text-white transition-colors">
                  দান করুন
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-4">যোগাযোগ</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-primary-foreground/80">
                <Phone className="w-4 h-4" />
                <span>+৮৮০ ১৭১২-৩৪৫৬৭৮</span>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/80">
                <Mail className="w-4 h-4" />
                <span>info@sabr.org</span>
              </li>
              <li className="flex items-start gap-2 text-primary-foreground/80">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>ঢাকা, বাংলাদেশ</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-bold mb-4">সামাজিক মাধ্যম</h3>
            <div className="flex gap-3">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-primary-foreground/80 mt-4 leading-relaxed">
              আমাদের ফেসবুক পেজে নিয়মিত আপডেট পান
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/70">
            <p>© ২০২৬ Sabr. সর্বস্বত্ব সংরক্ষিত।</p>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-secondary" />
              <span>বিশ্বাস, স্বচ্ছতা ও মানবসেবায় প্রতিশ্রুতিবদ্ধ</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}